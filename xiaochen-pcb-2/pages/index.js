import Link from 'next/link';
import config from '../config';

export default function Home() {
  return (
    <div>
      <h1>欢迎来到PCB资源分享网站</h1>
      <p>分享PCB设计、制造、测试等相关知识。</p>
      <Link href={config.xiaohongshu}><button>访问我的小红书</button></Link>
      <Link href={config.douyin}><button>访问我的抖音</button></Link>
    </div>
  );
}
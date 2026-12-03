import { Elysia } from 'elysia'
import { xAmzTargetIotsecuredtunnelingClosetunnel } from './modules/xAmzTargetIotsecuredtunnelingClosetunnel'
import { xAmzTargetIotsecuredtunnelingDescribetunnel } from './modules/xAmzTargetIotsecuredtunnelingDescribetunnel'
import { xAmzTargetIotsecuredtunnelingListtagsforresource } from './modules/xAmzTargetIotsecuredtunnelingListtagsforresource'
import { xAmzTargetIotsecuredtunnelingListtunnels } from './modules/xAmzTargetIotsecuredtunnelingListtunnels'
import { xAmzTargetIotsecuredtunnelingOpentunnel } from './modules/xAmzTargetIotsecuredtunnelingOpentunnel'
import { xAmzTargetIotsecuredtunnelingRotatetunnelaccesstoken } from './modules/xAmzTargetIotsecuredtunnelingRotatetunnelaccesstoken'
import { xAmzTargetIotsecuredtunnelingTagresource } from './modules/xAmzTargetIotsecuredtunnelingTagresource'
import { xAmzTargetIotsecuredtunnelingUntagresource } from './modules/xAmzTargetIotsecuredtunnelingUntagresource'

export const app = new Elysia()
  .use(xAmzTargetIotsecuredtunnelingClosetunnel)
  .use(xAmzTargetIotsecuredtunnelingDescribetunnel)
  .use(xAmzTargetIotsecuredtunnelingListtagsforresource)
  .use(xAmzTargetIotsecuredtunnelingListtunnels)
  .use(xAmzTargetIotsecuredtunnelingOpentunnel)
  .use(xAmzTargetIotsecuredtunnelingRotatetunnelaccesstoken)
  .use(xAmzTargetIotsecuredtunnelingTagresource)
  .use(xAmzTargetIotsecuredtunnelingUntagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

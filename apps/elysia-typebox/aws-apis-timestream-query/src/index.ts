import { Elysia } from 'elysia'
import { xAmzTargetTimestream20181101Cancelquery } from './modules/xAmzTargetTimestream20181101Cancelquery'
import { xAmzTargetTimestream20181101Createscheduledquery } from './modules/xAmzTargetTimestream20181101Createscheduledquery'
import { xAmzTargetTimestream20181101Deletescheduledquery } from './modules/xAmzTargetTimestream20181101Deletescheduledquery'
import { xAmzTargetTimestream20181101Describeendpoints } from './modules/xAmzTargetTimestream20181101Describeendpoints'
import { xAmzTargetTimestream20181101Describescheduledquery } from './modules/xAmzTargetTimestream20181101Describescheduledquery'
import { xAmzTargetTimestream20181101Executescheduledquery } from './modules/xAmzTargetTimestream20181101Executescheduledquery'
import { xAmzTargetTimestream20181101Listscheduledqueries } from './modules/xAmzTargetTimestream20181101Listscheduledqueries'
import { xAmzTargetTimestream20181101Listtagsforresource } from './modules/xAmzTargetTimestream20181101Listtagsforresource'
import { xAmzTargetTimestream20181101Preparequery } from './modules/xAmzTargetTimestream20181101Preparequery'
import { xAmzTargetTimestream20181101Query } from './modules/xAmzTargetTimestream20181101Query'
import { xAmzTargetTimestream20181101Tagresource } from './modules/xAmzTargetTimestream20181101Tagresource'
import { xAmzTargetTimestream20181101Untagresource } from './modules/xAmzTargetTimestream20181101Untagresource'
import { xAmzTargetTimestream20181101Updatescheduledquery } from './modules/xAmzTargetTimestream20181101Updatescheduledquery'

export const app = new Elysia()
  .use(xAmzTargetTimestream20181101Cancelquery)
  .use(xAmzTargetTimestream20181101Createscheduledquery)
  .use(xAmzTargetTimestream20181101Deletescheduledquery)
  .use(xAmzTargetTimestream20181101Describeendpoints)
  .use(xAmzTargetTimestream20181101Describescheduledquery)
  .use(xAmzTargetTimestream20181101Executescheduledquery)
  .use(xAmzTargetTimestream20181101Listscheduledqueries)
  .use(xAmzTargetTimestream20181101Listtagsforresource)
  .use(xAmzTargetTimestream20181101Preparequery)
  .use(xAmzTargetTimestream20181101Query)
  .use(xAmzTargetTimestream20181101Tagresource)
  .use(xAmzTargetTimestream20181101Untagresource)
  .use(xAmzTargetTimestream20181101Updatescheduledquery)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

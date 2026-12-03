import { Elysia } from 'elysia'
import { xAmzTargetBaldrapiserviceCopybackuptoregion } from './modules/xAmzTargetBaldrapiserviceCopybackuptoregion'
import { xAmzTargetBaldrapiserviceCreatecluster } from './modules/xAmzTargetBaldrapiserviceCreatecluster'
import { xAmzTargetBaldrapiserviceCreatehsm } from './modules/xAmzTargetBaldrapiserviceCreatehsm'
import { xAmzTargetBaldrapiserviceDeletebackup } from './modules/xAmzTargetBaldrapiserviceDeletebackup'
import { xAmzTargetBaldrapiserviceDeletecluster } from './modules/xAmzTargetBaldrapiserviceDeletecluster'
import { xAmzTargetBaldrapiserviceDeletehsm } from './modules/xAmzTargetBaldrapiserviceDeletehsm'
import { xAmzTargetBaldrapiserviceDescribebackups } from './modules/xAmzTargetBaldrapiserviceDescribebackups'
import { xAmzTargetBaldrapiserviceDescribeclusters } from './modules/xAmzTargetBaldrapiserviceDescribeclusters'
import { xAmzTargetBaldrapiserviceInitializecluster } from './modules/xAmzTargetBaldrapiserviceInitializecluster'
import { xAmzTargetBaldrapiserviceListtags } from './modules/xAmzTargetBaldrapiserviceListtags'
import { xAmzTargetBaldrapiserviceModifybackupattributes } from './modules/xAmzTargetBaldrapiserviceModifybackupattributes'
import { xAmzTargetBaldrapiserviceModifycluster } from './modules/xAmzTargetBaldrapiserviceModifycluster'
import { xAmzTargetBaldrapiserviceRestorebackup } from './modules/xAmzTargetBaldrapiserviceRestorebackup'
import { xAmzTargetBaldrapiserviceTagresource } from './modules/xAmzTargetBaldrapiserviceTagresource'
import { xAmzTargetBaldrapiserviceUntagresource } from './modules/xAmzTargetBaldrapiserviceUntagresource'

export const app = new Elysia()
  .use(xAmzTargetBaldrapiserviceCopybackuptoregion)
  .use(xAmzTargetBaldrapiserviceCreatecluster)
  .use(xAmzTargetBaldrapiserviceCreatehsm)
  .use(xAmzTargetBaldrapiserviceDeletebackup)
  .use(xAmzTargetBaldrapiserviceDeletecluster)
  .use(xAmzTargetBaldrapiserviceDeletehsm)
  .use(xAmzTargetBaldrapiserviceDescribebackups)
  .use(xAmzTargetBaldrapiserviceDescribeclusters)
  .use(xAmzTargetBaldrapiserviceInitializecluster)
  .use(xAmzTargetBaldrapiserviceListtags)
  .use(xAmzTargetBaldrapiserviceModifybackupattributes)
  .use(xAmzTargetBaldrapiserviceModifycluster)
  .use(xAmzTargetBaldrapiserviceRestorebackup)
  .use(xAmzTargetBaldrapiserviceTagresource)
  .use(xAmzTargetBaldrapiserviceUntagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

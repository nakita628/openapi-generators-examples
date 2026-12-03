import { Elysia } from 'elysia'
import { xAmzTargetAmazondaxv3Createcluster } from './modules/xAmzTargetAmazondaxv3Createcluster'
import { xAmzTargetAmazondaxv3Createparametergroup } from './modules/xAmzTargetAmazondaxv3Createparametergroup'
import { xAmzTargetAmazondaxv3Createsubnetgroup } from './modules/xAmzTargetAmazondaxv3Createsubnetgroup'
import { xAmzTargetAmazondaxv3Decreasereplicationfactor } from './modules/xAmzTargetAmazondaxv3Decreasereplicationfactor'
import { xAmzTargetAmazondaxv3Deletecluster } from './modules/xAmzTargetAmazondaxv3Deletecluster'
import { xAmzTargetAmazondaxv3Deleteparametergroup } from './modules/xAmzTargetAmazondaxv3Deleteparametergroup'
import { xAmzTargetAmazondaxv3Deletesubnetgroup } from './modules/xAmzTargetAmazondaxv3Deletesubnetgroup'
import { xAmzTargetAmazondaxv3Describeclusters } from './modules/xAmzTargetAmazondaxv3Describeclusters'
import { xAmzTargetAmazondaxv3Describedefaultparameters } from './modules/xAmzTargetAmazondaxv3Describedefaultparameters'
import { xAmzTargetAmazondaxv3Describeevents } from './modules/xAmzTargetAmazondaxv3Describeevents'
import { xAmzTargetAmazondaxv3Describeparametergroups } from './modules/xAmzTargetAmazondaxv3Describeparametergroups'
import { xAmzTargetAmazondaxv3Describeparameters } from './modules/xAmzTargetAmazondaxv3Describeparameters'
import { xAmzTargetAmazondaxv3Describesubnetgroups } from './modules/xAmzTargetAmazondaxv3Describesubnetgroups'
import { xAmzTargetAmazondaxv3Increasereplicationfactor } from './modules/xAmzTargetAmazondaxv3Increasereplicationfactor'
import { xAmzTargetAmazondaxv3Listtags } from './modules/xAmzTargetAmazondaxv3Listtags'
import { xAmzTargetAmazondaxv3Rebootnode } from './modules/xAmzTargetAmazondaxv3Rebootnode'
import { xAmzTargetAmazondaxv3Tagresource } from './modules/xAmzTargetAmazondaxv3Tagresource'
import { xAmzTargetAmazondaxv3Untagresource } from './modules/xAmzTargetAmazondaxv3Untagresource'
import { xAmzTargetAmazondaxv3Updatecluster } from './modules/xAmzTargetAmazondaxv3Updatecluster'
import { xAmzTargetAmazondaxv3Updateparametergroup } from './modules/xAmzTargetAmazondaxv3Updateparametergroup'
import { xAmzTargetAmazondaxv3Updatesubnetgroup } from './modules/xAmzTargetAmazondaxv3Updatesubnetgroup'

export const app = new Elysia()
  .use(xAmzTargetAmazondaxv3Createcluster)
  .use(xAmzTargetAmazondaxv3Createparametergroup)
  .use(xAmzTargetAmazondaxv3Createsubnetgroup)
  .use(xAmzTargetAmazondaxv3Decreasereplicationfactor)
  .use(xAmzTargetAmazondaxv3Deletecluster)
  .use(xAmzTargetAmazondaxv3Deleteparametergroup)
  .use(xAmzTargetAmazondaxv3Deletesubnetgroup)
  .use(xAmzTargetAmazondaxv3Describeclusters)
  .use(xAmzTargetAmazondaxv3Describedefaultparameters)
  .use(xAmzTargetAmazondaxv3Describeevents)
  .use(xAmzTargetAmazondaxv3Describeparametergroups)
  .use(xAmzTargetAmazondaxv3Describeparameters)
  .use(xAmzTargetAmazondaxv3Describesubnetgroups)
  .use(xAmzTargetAmazondaxv3Increasereplicationfactor)
  .use(xAmzTargetAmazondaxv3Listtags)
  .use(xAmzTargetAmazondaxv3Rebootnode)
  .use(xAmzTargetAmazondaxv3Tagresource)
  .use(xAmzTargetAmazondaxv3Untagresource)
  .use(xAmzTargetAmazondaxv3Updatecluster)
  .use(xAmzTargetAmazondaxv3Updateparametergroup)
  .use(xAmzTargetAmazondaxv3Updatesubnetgroup)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

import { Elysia } from 'elysia'
import { xAmzTargetResourcegroupstaggingapi20170126Describereportcreation } from './modules/xAmzTargetResourcegroupstaggingapi20170126Describereportcreation'
import { xAmzTargetResourcegroupstaggingapi20170126Getcompliancesummary } from './modules/xAmzTargetResourcegroupstaggingapi20170126Getcompliancesummary'
import { xAmzTargetResourcegroupstaggingapi20170126Getresources } from './modules/xAmzTargetResourcegroupstaggingapi20170126Getresources'
import { xAmzTargetResourcegroupstaggingapi20170126Gettagkeys } from './modules/xAmzTargetResourcegroupstaggingapi20170126Gettagkeys'
import { xAmzTargetResourcegroupstaggingapi20170126Gettagvalues } from './modules/xAmzTargetResourcegroupstaggingapi20170126Gettagvalues'
import { xAmzTargetResourcegroupstaggingapi20170126Startreportcreation } from './modules/xAmzTargetResourcegroupstaggingapi20170126Startreportcreation'
import { xAmzTargetResourcegroupstaggingapi20170126Tagresources } from './modules/xAmzTargetResourcegroupstaggingapi20170126Tagresources'
import { xAmzTargetResourcegroupstaggingapi20170126Untagresources } from './modules/xAmzTargetResourcegroupstaggingapi20170126Untagresources'

export const app = new Elysia()
  .use(xAmzTargetResourcegroupstaggingapi20170126Describereportcreation)
  .use(xAmzTargetResourcegroupstaggingapi20170126Getcompliancesummary)
  .use(xAmzTargetResourcegroupstaggingapi20170126Getresources)
  .use(xAmzTargetResourcegroupstaggingapi20170126Gettagkeys)
  .use(xAmzTargetResourcegroupstaggingapi20170126Gettagvalues)
  .use(xAmzTargetResourcegroupstaggingapi20170126Startreportcreation)
  .use(xAmzTargetResourcegroupstaggingapi20170126Tagresources)
  .use(xAmzTargetResourcegroupstaggingapi20170126Untagresources)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

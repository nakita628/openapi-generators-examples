import { Elysia } from 'elysia'
import { xAmzTargetCodepipeline20150709Acknowledgejob } from './modules/xAmzTargetCodepipeline20150709Acknowledgejob'
import { xAmzTargetCodepipeline20150709Acknowledgethirdpartyjob } from './modules/xAmzTargetCodepipeline20150709Acknowledgethirdpartyjob'
import { xAmzTargetCodepipeline20150709Createcustomactiontype } from './modules/xAmzTargetCodepipeline20150709Createcustomactiontype'
import { xAmzTargetCodepipeline20150709Createpipeline } from './modules/xAmzTargetCodepipeline20150709Createpipeline'
import { xAmzTargetCodepipeline20150709Deletecustomactiontype } from './modules/xAmzTargetCodepipeline20150709Deletecustomactiontype'
import { xAmzTargetCodepipeline20150709Deletepipeline } from './modules/xAmzTargetCodepipeline20150709Deletepipeline'
import { xAmzTargetCodepipeline20150709Deletewebhook } from './modules/xAmzTargetCodepipeline20150709Deletewebhook'
import { xAmzTargetCodepipeline20150709Deregisterwebhookwiththirdparty } from './modules/xAmzTargetCodepipeline20150709Deregisterwebhookwiththirdparty'
import { xAmzTargetCodepipeline20150709Disablestagetransition } from './modules/xAmzTargetCodepipeline20150709Disablestagetransition'
import { xAmzTargetCodepipeline20150709Enablestagetransition } from './modules/xAmzTargetCodepipeline20150709Enablestagetransition'
import { xAmzTargetCodepipeline20150709Getactiontype } from './modules/xAmzTargetCodepipeline20150709Getactiontype'
import { xAmzTargetCodepipeline20150709Getjobdetails } from './modules/xAmzTargetCodepipeline20150709Getjobdetails'
import { xAmzTargetCodepipeline20150709Getpipeline } from './modules/xAmzTargetCodepipeline20150709Getpipeline'
import { xAmzTargetCodepipeline20150709Getpipelineexecution } from './modules/xAmzTargetCodepipeline20150709Getpipelineexecution'
import { xAmzTargetCodepipeline20150709Getpipelinestate } from './modules/xAmzTargetCodepipeline20150709Getpipelinestate'
import { xAmzTargetCodepipeline20150709Getthirdpartyjobdetails } from './modules/xAmzTargetCodepipeline20150709Getthirdpartyjobdetails'
import { xAmzTargetCodepipeline20150709Listactionexecutions } from './modules/xAmzTargetCodepipeline20150709Listactionexecutions'
import { xAmzTargetCodepipeline20150709Listactiontypes } from './modules/xAmzTargetCodepipeline20150709Listactiontypes'
import { xAmzTargetCodepipeline20150709Listpipelineexecutions } from './modules/xAmzTargetCodepipeline20150709Listpipelineexecutions'
import { xAmzTargetCodepipeline20150709Listpipelines } from './modules/xAmzTargetCodepipeline20150709Listpipelines'
import { xAmzTargetCodepipeline20150709Listtagsforresource } from './modules/xAmzTargetCodepipeline20150709Listtagsforresource'
import { xAmzTargetCodepipeline20150709Listwebhooks } from './modules/xAmzTargetCodepipeline20150709Listwebhooks'
import { xAmzTargetCodepipeline20150709Pollforjobs } from './modules/xAmzTargetCodepipeline20150709Pollforjobs'
import { xAmzTargetCodepipeline20150709Pollforthirdpartyjobs } from './modules/xAmzTargetCodepipeline20150709Pollforthirdpartyjobs'
import { xAmzTargetCodepipeline20150709Putactionrevision } from './modules/xAmzTargetCodepipeline20150709Putactionrevision'
import { xAmzTargetCodepipeline20150709Putapprovalresult } from './modules/xAmzTargetCodepipeline20150709Putapprovalresult'
import { xAmzTargetCodepipeline20150709Putjobfailureresult } from './modules/xAmzTargetCodepipeline20150709Putjobfailureresult'
import { xAmzTargetCodepipeline20150709Putjobsuccessresult } from './modules/xAmzTargetCodepipeline20150709Putjobsuccessresult'
import { xAmzTargetCodepipeline20150709Putthirdpartyjobfailureresult } from './modules/xAmzTargetCodepipeline20150709Putthirdpartyjobfailureresult'
import { xAmzTargetCodepipeline20150709Putthirdpartyjobsuccessresult } from './modules/xAmzTargetCodepipeline20150709Putthirdpartyjobsuccessresult'
import { xAmzTargetCodepipeline20150709Putwebhook } from './modules/xAmzTargetCodepipeline20150709Putwebhook'
import { xAmzTargetCodepipeline20150709Registerwebhookwiththirdparty } from './modules/xAmzTargetCodepipeline20150709Registerwebhookwiththirdparty'
import { xAmzTargetCodepipeline20150709Retrystageexecution } from './modules/xAmzTargetCodepipeline20150709Retrystageexecution'
import { xAmzTargetCodepipeline20150709Startpipelineexecution } from './modules/xAmzTargetCodepipeline20150709Startpipelineexecution'
import { xAmzTargetCodepipeline20150709Stoppipelineexecution } from './modules/xAmzTargetCodepipeline20150709Stoppipelineexecution'
import { xAmzTargetCodepipeline20150709Tagresource } from './modules/xAmzTargetCodepipeline20150709Tagresource'
import { xAmzTargetCodepipeline20150709Untagresource } from './modules/xAmzTargetCodepipeline20150709Untagresource'
import { xAmzTargetCodepipeline20150709Updateactiontype } from './modules/xAmzTargetCodepipeline20150709Updateactiontype'
import { xAmzTargetCodepipeline20150709Updatepipeline } from './modules/xAmzTargetCodepipeline20150709Updatepipeline'

export const app = new Elysia()
  .use(xAmzTargetCodepipeline20150709Acknowledgejob)
  .use(xAmzTargetCodepipeline20150709Acknowledgethirdpartyjob)
  .use(xAmzTargetCodepipeline20150709Createcustomactiontype)
  .use(xAmzTargetCodepipeline20150709Createpipeline)
  .use(xAmzTargetCodepipeline20150709Deletecustomactiontype)
  .use(xAmzTargetCodepipeline20150709Deletepipeline)
  .use(xAmzTargetCodepipeline20150709Deletewebhook)
  .use(xAmzTargetCodepipeline20150709Deregisterwebhookwiththirdparty)
  .use(xAmzTargetCodepipeline20150709Disablestagetransition)
  .use(xAmzTargetCodepipeline20150709Enablestagetransition)
  .use(xAmzTargetCodepipeline20150709Getactiontype)
  .use(xAmzTargetCodepipeline20150709Getjobdetails)
  .use(xAmzTargetCodepipeline20150709Getpipeline)
  .use(xAmzTargetCodepipeline20150709Getpipelineexecution)
  .use(xAmzTargetCodepipeline20150709Getpipelinestate)
  .use(xAmzTargetCodepipeline20150709Getthirdpartyjobdetails)
  .use(xAmzTargetCodepipeline20150709Listactionexecutions)
  .use(xAmzTargetCodepipeline20150709Listactiontypes)
  .use(xAmzTargetCodepipeline20150709Listpipelineexecutions)
  .use(xAmzTargetCodepipeline20150709Listpipelines)
  .use(xAmzTargetCodepipeline20150709Listtagsforresource)
  .use(xAmzTargetCodepipeline20150709Listwebhooks)
  .use(xAmzTargetCodepipeline20150709Pollforjobs)
  .use(xAmzTargetCodepipeline20150709Pollforthirdpartyjobs)
  .use(xAmzTargetCodepipeline20150709Putactionrevision)
  .use(xAmzTargetCodepipeline20150709Putapprovalresult)
  .use(xAmzTargetCodepipeline20150709Putjobfailureresult)
  .use(xAmzTargetCodepipeline20150709Putjobsuccessresult)
  .use(xAmzTargetCodepipeline20150709Putthirdpartyjobfailureresult)
  .use(xAmzTargetCodepipeline20150709Putthirdpartyjobsuccessresult)
  .use(xAmzTargetCodepipeline20150709Putwebhook)
  .use(xAmzTargetCodepipeline20150709Registerwebhookwiththirdparty)
  .use(xAmzTargetCodepipeline20150709Retrystageexecution)
  .use(xAmzTargetCodepipeline20150709Startpipelineexecution)
  .use(xAmzTargetCodepipeline20150709Stoppipelineexecution)
  .use(xAmzTargetCodepipeline20150709Tagresource)
  .use(xAmzTargetCodepipeline20150709Untagresource)
  .use(xAmzTargetCodepipeline20150709Updateactiontype)
  .use(xAmzTargetCodepipeline20150709Updatepipeline)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

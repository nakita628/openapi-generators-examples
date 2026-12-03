import { Elysia } from 'elysia'
import { actionAttachinstances } from './modules/actionAttachinstances'
import { actionAttachloadbalancertargetgroups } from './modules/actionAttachloadbalancertargetgroups'
import { actionAttachloadbalancers } from './modules/actionAttachloadbalancers'
import { actionAttachtrafficsources } from './modules/actionAttachtrafficsources'
import { actionBatchdeletescheduledaction } from './modules/actionBatchdeletescheduledaction'
import { actionBatchputscheduledupdategroupaction } from './modules/actionBatchputscheduledupdategroupaction'
import { actionCancelinstancerefresh } from './modules/actionCancelinstancerefresh'
import { actionCompletelifecycleaction } from './modules/actionCompletelifecycleaction'
import { actionCreateautoscalinggroup } from './modules/actionCreateautoscalinggroup'
import { actionCreatelaunchconfiguration } from './modules/actionCreatelaunchconfiguration'
import { actionCreateorupdatetags } from './modules/actionCreateorupdatetags'
import { actionDeleteautoscalinggroup } from './modules/actionDeleteautoscalinggroup'
import { actionDeletelaunchconfiguration } from './modules/actionDeletelaunchconfiguration'
import { actionDeletelifecyclehook } from './modules/actionDeletelifecyclehook'
import { actionDeletenotificationconfiguration } from './modules/actionDeletenotificationconfiguration'
import { actionDeletepolicy } from './modules/actionDeletepolicy'
import { actionDeletescheduledaction } from './modules/actionDeletescheduledaction'
import { actionDeletetags } from './modules/actionDeletetags'
import { actionDeletewarmpool } from './modules/actionDeletewarmpool'
import { actionDescribeaccountlimits } from './modules/actionDescribeaccountlimits'
import { actionDescribeadjustmenttypes } from './modules/actionDescribeadjustmenttypes'
import { actionDescribeautoscalinggroups } from './modules/actionDescribeautoscalinggroups'
import { actionDescribeautoscalinginstances } from './modules/actionDescribeautoscalinginstances'
import { actionDescribeautoscalingnotificationtypes } from './modules/actionDescribeautoscalingnotificationtypes'
import { actionDescribeinstancerefreshes } from './modules/actionDescribeinstancerefreshes'
import { actionDescribelaunchconfigurations } from './modules/actionDescribelaunchconfigurations'
import { actionDescribelifecyclehooktypes } from './modules/actionDescribelifecyclehooktypes'
import { actionDescribelifecyclehooks } from './modules/actionDescribelifecyclehooks'
import { actionDescribeloadbalancertargetgroups } from './modules/actionDescribeloadbalancertargetgroups'
import { actionDescribeloadbalancers } from './modules/actionDescribeloadbalancers'
import { actionDescribemetriccollectiontypes } from './modules/actionDescribemetriccollectiontypes'
import { actionDescribenotificationconfigurations } from './modules/actionDescribenotificationconfigurations'
import { actionDescribepolicies } from './modules/actionDescribepolicies'
import { actionDescribescalingactivities } from './modules/actionDescribescalingactivities'
import { actionDescribescalingprocesstypes } from './modules/actionDescribescalingprocesstypes'
import { actionDescribescheduledactions } from './modules/actionDescribescheduledactions'
import { actionDescribetags } from './modules/actionDescribetags'
import { actionDescribeterminationpolicytypes } from './modules/actionDescribeterminationpolicytypes'
import { actionDescribetrafficsources } from './modules/actionDescribetrafficsources'
import { actionDescribewarmpool } from './modules/actionDescribewarmpool'
import { actionDetachinstances } from './modules/actionDetachinstances'
import { actionDetachloadbalancertargetgroups } from './modules/actionDetachloadbalancertargetgroups'
import { actionDetachloadbalancers } from './modules/actionDetachloadbalancers'
import { actionDetachtrafficsources } from './modules/actionDetachtrafficsources'
import { actionDisablemetricscollection } from './modules/actionDisablemetricscollection'
import { actionEnablemetricscollection } from './modules/actionEnablemetricscollection'
import { actionEnterstandby } from './modules/actionEnterstandby'
import { actionExecutepolicy } from './modules/actionExecutepolicy'
import { actionExitstandby } from './modules/actionExitstandby'
import { actionGetpredictivescalingforecast } from './modules/actionGetpredictivescalingforecast'
import { actionPutlifecyclehook } from './modules/actionPutlifecyclehook'
import { actionPutnotificationconfiguration } from './modules/actionPutnotificationconfiguration'
import { actionPutscalingpolicy } from './modules/actionPutscalingpolicy'
import { actionPutscheduledupdategroupaction } from './modules/actionPutscheduledupdategroupaction'
import { actionPutwarmpool } from './modules/actionPutwarmpool'
import { actionRecordlifecycleactionheartbeat } from './modules/actionRecordlifecycleactionheartbeat'
import { actionResumeprocesses } from './modules/actionResumeprocesses'
import { actionRollbackinstancerefresh } from './modules/actionRollbackinstancerefresh'
import { actionSetdesiredcapacity } from './modules/actionSetdesiredcapacity'
import { actionSetinstancehealth } from './modules/actionSetinstancehealth'
import { actionSetinstanceprotection } from './modules/actionSetinstanceprotection'
import { actionStartinstancerefresh } from './modules/actionStartinstancerefresh'
import { actionSuspendprocesses } from './modules/actionSuspendprocesses'
import { actionTerminateinstanceinautoscalinggroup } from './modules/actionTerminateinstanceinautoscalinggroup'
import { actionUpdateautoscalinggroup } from './modules/actionUpdateautoscalinggroup'

export const app = new Elysia()
  .use(actionAttachinstances)
  .use(actionAttachloadbalancertargetgroups)
  .use(actionAttachloadbalancers)
  .use(actionAttachtrafficsources)
  .use(actionBatchdeletescheduledaction)
  .use(actionBatchputscheduledupdategroupaction)
  .use(actionCancelinstancerefresh)
  .use(actionCompletelifecycleaction)
  .use(actionCreateautoscalinggroup)
  .use(actionCreatelaunchconfiguration)
  .use(actionCreateorupdatetags)
  .use(actionDeleteautoscalinggroup)
  .use(actionDeletelaunchconfiguration)
  .use(actionDeletelifecyclehook)
  .use(actionDeletenotificationconfiguration)
  .use(actionDeletepolicy)
  .use(actionDeletescheduledaction)
  .use(actionDeletetags)
  .use(actionDeletewarmpool)
  .use(actionDescribeaccountlimits)
  .use(actionDescribeadjustmenttypes)
  .use(actionDescribeautoscalinggroups)
  .use(actionDescribeautoscalinginstances)
  .use(actionDescribeautoscalingnotificationtypes)
  .use(actionDescribeinstancerefreshes)
  .use(actionDescribelaunchconfigurations)
  .use(actionDescribelifecyclehooktypes)
  .use(actionDescribelifecyclehooks)
  .use(actionDescribeloadbalancertargetgroups)
  .use(actionDescribeloadbalancers)
  .use(actionDescribemetriccollectiontypes)
  .use(actionDescribenotificationconfigurations)
  .use(actionDescribepolicies)
  .use(actionDescribescalingactivities)
  .use(actionDescribescalingprocesstypes)
  .use(actionDescribescheduledactions)
  .use(actionDescribetags)
  .use(actionDescribeterminationpolicytypes)
  .use(actionDescribetrafficsources)
  .use(actionDescribewarmpool)
  .use(actionDetachinstances)
  .use(actionDetachloadbalancertargetgroups)
  .use(actionDetachloadbalancers)
  .use(actionDetachtrafficsources)
  .use(actionDisablemetricscollection)
  .use(actionEnablemetricscollection)
  .use(actionEnterstandby)
  .use(actionExecutepolicy)
  .use(actionExitstandby)
  .use(actionGetpredictivescalingforecast)
  .use(actionPutlifecyclehook)
  .use(actionPutnotificationconfiguration)
  .use(actionPutscalingpolicy)
  .use(actionPutscheduledupdategroupaction)
  .use(actionPutwarmpool)
  .use(actionRecordlifecycleactionheartbeat)
  .use(actionResumeprocesses)
  .use(actionRollbackinstancerefresh)
  .use(actionSetdesiredcapacity)
  .use(actionSetinstancehealth)
  .use(actionSetinstanceprotection)
  .use(actionStartinstancerefresh)
  .use(actionSuspendprocesses)
  .use(actionTerminateinstanceinautoscalinggroup)
  .use(actionUpdateautoscalinggroup)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

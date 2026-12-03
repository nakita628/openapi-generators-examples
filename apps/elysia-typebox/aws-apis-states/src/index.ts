import { Elysia } from 'elysia'
import { xAmzTargetAwsstepfunctionsCreateactivity } from './modules/xAmzTargetAwsstepfunctionsCreateactivity'
import { xAmzTargetAwsstepfunctionsCreatestatemachine } from './modules/xAmzTargetAwsstepfunctionsCreatestatemachine'
import { xAmzTargetAwsstepfunctionsCreatestatemachinealias } from './modules/xAmzTargetAwsstepfunctionsCreatestatemachinealias'
import { xAmzTargetAwsstepfunctionsDeleteactivity } from './modules/xAmzTargetAwsstepfunctionsDeleteactivity'
import { xAmzTargetAwsstepfunctionsDeletestatemachine } from './modules/xAmzTargetAwsstepfunctionsDeletestatemachine'
import { xAmzTargetAwsstepfunctionsDeletestatemachinealias } from './modules/xAmzTargetAwsstepfunctionsDeletestatemachinealias'
import { xAmzTargetAwsstepfunctionsDeletestatemachineversion } from './modules/xAmzTargetAwsstepfunctionsDeletestatemachineversion'
import { xAmzTargetAwsstepfunctionsDescribeactivity } from './modules/xAmzTargetAwsstepfunctionsDescribeactivity'
import { xAmzTargetAwsstepfunctionsDescribeexecution } from './modules/xAmzTargetAwsstepfunctionsDescribeexecution'
import { xAmzTargetAwsstepfunctionsDescribemaprun } from './modules/xAmzTargetAwsstepfunctionsDescribemaprun'
import { xAmzTargetAwsstepfunctionsDescribestatemachine } from './modules/xAmzTargetAwsstepfunctionsDescribestatemachine'
import { xAmzTargetAwsstepfunctionsDescribestatemachinealias } from './modules/xAmzTargetAwsstepfunctionsDescribestatemachinealias'
import { xAmzTargetAwsstepfunctionsDescribestatemachineforexecution } from './modules/xAmzTargetAwsstepfunctionsDescribestatemachineforexecution'
import { xAmzTargetAwsstepfunctionsGetactivitytask } from './modules/xAmzTargetAwsstepfunctionsGetactivitytask'
import { xAmzTargetAwsstepfunctionsGetexecutionhistory } from './modules/xAmzTargetAwsstepfunctionsGetexecutionhistory'
import { xAmzTargetAwsstepfunctionsListactivities } from './modules/xAmzTargetAwsstepfunctionsListactivities'
import { xAmzTargetAwsstepfunctionsListexecutions } from './modules/xAmzTargetAwsstepfunctionsListexecutions'
import { xAmzTargetAwsstepfunctionsListmapruns } from './modules/xAmzTargetAwsstepfunctionsListmapruns'
import { xAmzTargetAwsstepfunctionsListstatemachinealiases } from './modules/xAmzTargetAwsstepfunctionsListstatemachinealiases'
import { xAmzTargetAwsstepfunctionsListstatemachineversions } from './modules/xAmzTargetAwsstepfunctionsListstatemachineversions'
import { xAmzTargetAwsstepfunctionsListstatemachines } from './modules/xAmzTargetAwsstepfunctionsListstatemachines'
import { xAmzTargetAwsstepfunctionsListtagsforresource } from './modules/xAmzTargetAwsstepfunctionsListtagsforresource'
import { xAmzTargetAwsstepfunctionsPublishstatemachineversion } from './modules/xAmzTargetAwsstepfunctionsPublishstatemachineversion'
import { xAmzTargetAwsstepfunctionsSendtaskfailure } from './modules/xAmzTargetAwsstepfunctionsSendtaskfailure'
import { xAmzTargetAwsstepfunctionsSendtaskheartbeat } from './modules/xAmzTargetAwsstepfunctionsSendtaskheartbeat'
import { xAmzTargetAwsstepfunctionsSendtasksuccess } from './modules/xAmzTargetAwsstepfunctionsSendtasksuccess'
import { xAmzTargetAwsstepfunctionsStartexecution } from './modules/xAmzTargetAwsstepfunctionsStartexecution'
import { xAmzTargetAwsstepfunctionsStartsyncexecution } from './modules/xAmzTargetAwsstepfunctionsStartsyncexecution'
import { xAmzTargetAwsstepfunctionsStopexecution } from './modules/xAmzTargetAwsstepfunctionsStopexecution'
import { xAmzTargetAwsstepfunctionsTagresource } from './modules/xAmzTargetAwsstepfunctionsTagresource'
import { xAmzTargetAwsstepfunctionsUntagresource } from './modules/xAmzTargetAwsstepfunctionsUntagresource'
import { xAmzTargetAwsstepfunctionsUpdatemaprun } from './modules/xAmzTargetAwsstepfunctionsUpdatemaprun'
import { xAmzTargetAwsstepfunctionsUpdatestatemachine } from './modules/xAmzTargetAwsstepfunctionsUpdatestatemachine'
import { xAmzTargetAwsstepfunctionsUpdatestatemachinealias } from './modules/xAmzTargetAwsstepfunctionsUpdatestatemachinealias'

export const app = new Elysia()
  .use(xAmzTargetAwsstepfunctionsCreateactivity)
  .use(xAmzTargetAwsstepfunctionsCreatestatemachine)
  .use(xAmzTargetAwsstepfunctionsCreatestatemachinealias)
  .use(xAmzTargetAwsstepfunctionsDeleteactivity)
  .use(xAmzTargetAwsstepfunctionsDeletestatemachine)
  .use(xAmzTargetAwsstepfunctionsDeletestatemachinealias)
  .use(xAmzTargetAwsstepfunctionsDeletestatemachineversion)
  .use(xAmzTargetAwsstepfunctionsDescribeactivity)
  .use(xAmzTargetAwsstepfunctionsDescribeexecution)
  .use(xAmzTargetAwsstepfunctionsDescribemaprun)
  .use(xAmzTargetAwsstepfunctionsDescribestatemachine)
  .use(xAmzTargetAwsstepfunctionsDescribestatemachinealias)
  .use(xAmzTargetAwsstepfunctionsDescribestatemachineforexecution)
  .use(xAmzTargetAwsstepfunctionsGetactivitytask)
  .use(xAmzTargetAwsstepfunctionsGetexecutionhistory)
  .use(xAmzTargetAwsstepfunctionsListactivities)
  .use(xAmzTargetAwsstepfunctionsListexecutions)
  .use(xAmzTargetAwsstepfunctionsListmapruns)
  .use(xAmzTargetAwsstepfunctionsListstatemachinealiases)
  .use(xAmzTargetAwsstepfunctionsListstatemachineversions)
  .use(xAmzTargetAwsstepfunctionsListstatemachines)
  .use(xAmzTargetAwsstepfunctionsListtagsforresource)
  .use(xAmzTargetAwsstepfunctionsPublishstatemachineversion)
  .use(xAmzTargetAwsstepfunctionsSendtaskfailure)
  .use(xAmzTargetAwsstepfunctionsSendtaskheartbeat)
  .use(xAmzTargetAwsstepfunctionsSendtasksuccess)
  .use(xAmzTargetAwsstepfunctionsStartexecution)
  .use(xAmzTargetAwsstepfunctionsStartsyncexecution)
  .use(xAmzTargetAwsstepfunctionsStopexecution)
  .use(xAmzTargetAwsstepfunctionsTagresource)
  .use(xAmzTargetAwsstepfunctionsUntagresource)
  .use(xAmzTargetAwsstepfunctionsUpdatemaprun)
  .use(xAmzTargetAwsstepfunctionsUpdatestatemachine)
  .use(xAmzTargetAwsstepfunctionsUpdatestatemachinealias)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

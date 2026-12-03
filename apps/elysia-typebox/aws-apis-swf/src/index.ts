import { Elysia } from 'elysia'
import { xAmzTargetSimpleworkflowserviceCountclosedworkflowexecutions } from './modules/xAmzTargetSimpleworkflowserviceCountclosedworkflowexecutions'
import { xAmzTargetSimpleworkflowserviceCountopenworkflowexecutions } from './modules/xAmzTargetSimpleworkflowserviceCountopenworkflowexecutions'
import { xAmzTargetSimpleworkflowserviceCountpendingactivitytasks } from './modules/xAmzTargetSimpleworkflowserviceCountpendingactivitytasks'
import { xAmzTargetSimpleworkflowserviceCountpendingdecisiontasks } from './modules/xAmzTargetSimpleworkflowserviceCountpendingdecisiontasks'
import { xAmzTargetSimpleworkflowserviceDeprecateactivitytype } from './modules/xAmzTargetSimpleworkflowserviceDeprecateactivitytype'
import { xAmzTargetSimpleworkflowserviceDeprecatedomain } from './modules/xAmzTargetSimpleworkflowserviceDeprecatedomain'
import { xAmzTargetSimpleworkflowserviceDeprecateworkflowtype } from './modules/xAmzTargetSimpleworkflowserviceDeprecateworkflowtype'
import { xAmzTargetSimpleworkflowserviceDescribeactivitytype } from './modules/xAmzTargetSimpleworkflowserviceDescribeactivitytype'
import { xAmzTargetSimpleworkflowserviceDescribedomain } from './modules/xAmzTargetSimpleworkflowserviceDescribedomain'
import { xAmzTargetSimpleworkflowserviceDescribeworkflowexecution } from './modules/xAmzTargetSimpleworkflowserviceDescribeworkflowexecution'
import { xAmzTargetSimpleworkflowserviceDescribeworkflowtype } from './modules/xAmzTargetSimpleworkflowserviceDescribeworkflowtype'
import { xAmzTargetSimpleworkflowserviceGetworkflowexecutionhistory } from './modules/xAmzTargetSimpleworkflowserviceGetworkflowexecutionhistory'
import { xAmzTargetSimpleworkflowserviceListactivitytypes } from './modules/xAmzTargetSimpleworkflowserviceListactivitytypes'
import { xAmzTargetSimpleworkflowserviceListclosedworkflowexecutions } from './modules/xAmzTargetSimpleworkflowserviceListclosedworkflowexecutions'
import { xAmzTargetSimpleworkflowserviceListdomains } from './modules/xAmzTargetSimpleworkflowserviceListdomains'
import { xAmzTargetSimpleworkflowserviceListopenworkflowexecutions } from './modules/xAmzTargetSimpleworkflowserviceListopenworkflowexecutions'
import { xAmzTargetSimpleworkflowserviceListtagsforresource } from './modules/xAmzTargetSimpleworkflowserviceListtagsforresource'
import { xAmzTargetSimpleworkflowserviceListworkflowtypes } from './modules/xAmzTargetSimpleworkflowserviceListworkflowtypes'
import { xAmzTargetSimpleworkflowservicePollforactivitytask } from './modules/xAmzTargetSimpleworkflowservicePollforactivitytask'
import { xAmzTargetSimpleworkflowservicePollfordecisiontask } from './modules/xAmzTargetSimpleworkflowservicePollfordecisiontask'
import { xAmzTargetSimpleworkflowserviceRecordactivitytaskheartbeat } from './modules/xAmzTargetSimpleworkflowserviceRecordactivitytaskheartbeat'
import { xAmzTargetSimpleworkflowserviceRegisteractivitytype } from './modules/xAmzTargetSimpleworkflowserviceRegisteractivitytype'
import { xAmzTargetSimpleworkflowserviceRegisterdomain } from './modules/xAmzTargetSimpleworkflowserviceRegisterdomain'
import { xAmzTargetSimpleworkflowserviceRegisterworkflowtype } from './modules/xAmzTargetSimpleworkflowserviceRegisterworkflowtype'
import { xAmzTargetSimpleworkflowserviceRequestcancelworkflowexecution } from './modules/xAmzTargetSimpleworkflowserviceRequestcancelworkflowexecution'
import { xAmzTargetSimpleworkflowserviceRespondactivitytaskcanceled } from './modules/xAmzTargetSimpleworkflowserviceRespondactivitytaskcanceled'
import { xAmzTargetSimpleworkflowserviceRespondactivitytaskcompleted } from './modules/xAmzTargetSimpleworkflowserviceRespondactivitytaskcompleted'
import { xAmzTargetSimpleworkflowserviceRespondactivitytaskfailed } from './modules/xAmzTargetSimpleworkflowserviceRespondactivitytaskfailed'
import { xAmzTargetSimpleworkflowserviceResponddecisiontaskcompleted } from './modules/xAmzTargetSimpleworkflowserviceResponddecisiontaskcompleted'
import { xAmzTargetSimpleworkflowserviceSignalworkflowexecution } from './modules/xAmzTargetSimpleworkflowserviceSignalworkflowexecution'
import { xAmzTargetSimpleworkflowserviceStartworkflowexecution } from './modules/xAmzTargetSimpleworkflowserviceStartworkflowexecution'
import { xAmzTargetSimpleworkflowserviceTagresource } from './modules/xAmzTargetSimpleworkflowserviceTagresource'
import { xAmzTargetSimpleworkflowserviceTerminateworkflowexecution } from './modules/xAmzTargetSimpleworkflowserviceTerminateworkflowexecution'
import { xAmzTargetSimpleworkflowserviceUndeprecateactivitytype } from './modules/xAmzTargetSimpleworkflowserviceUndeprecateactivitytype'
import { xAmzTargetSimpleworkflowserviceUndeprecatedomain } from './modules/xAmzTargetSimpleworkflowserviceUndeprecatedomain'
import { xAmzTargetSimpleworkflowserviceUndeprecateworkflowtype } from './modules/xAmzTargetSimpleworkflowserviceUndeprecateworkflowtype'
import { xAmzTargetSimpleworkflowserviceUntagresource } from './modules/xAmzTargetSimpleworkflowserviceUntagresource'

export const app = new Elysia()
  .use(xAmzTargetSimpleworkflowserviceCountclosedworkflowexecutions)
  .use(xAmzTargetSimpleworkflowserviceCountopenworkflowexecutions)
  .use(xAmzTargetSimpleworkflowserviceCountpendingactivitytasks)
  .use(xAmzTargetSimpleworkflowserviceCountpendingdecisiontasks)
  .use(xAmzTargetSimpleworkflowserviceDeprecateactivitytype)
  .use(xAmzTargetSimpleworkflowserviceDeprecatedomain)
  .use(xAmzTargetSimpleworkflowserviceDeprecateworkflowtype)
  .use(xAmzTargetSimpleworkflowserviceDescribeactivitytype)
  .use(xAmzTargetSimpleworkflowserviceDescribedomain)
  .use(xAmzTargetSimpleworkflowserviceDescribeworkflowexecution)
  .use(xAmzTargetSimpleworkflowserviceDescribeworkflowtype)
  .use(xAmzTargetSimpleworkflowserviceGetworkflowexecutionhistory)
  .use(xAmzTargetSimpleworkflowserviceListactivitytypes)
  .use(xAmzTargetSimpleworkflowserviceListclosedworkflowexecutions)
  .use(xAmzTargetSimpleworkflowserviceListdomains)
  .use(xAmzTargetSimpleworkflowserviceListopenworkflowexecutions)
  .use(xAmzTargetSimpleworkflowserviceListtagsforresource)
  .use(xAmzTargetSimpleworkflowserviceListworkflowtypes)
  .use(xAmzTargetSimpleworkflowservicePollforactivitytask)
  .use(xAmzTargetSimpleworkflowservicePollfordecisiontask)
  .use(xAmzTargetSimpleworkflowserviceRecordactivitytaskheartbeat)
  .use(xAmzTargetSimpleworkflowserviceRegisteractivitytype)
  .use(xAmzTargetSimpleworkflowserviceRegisterdomain)
  .use(xAmzTargetSimpleworkflowserviceRegisterworkflowtype)
  .use(xAmzTargetSimpleworkflowserviceRequestcancelworkflowexecution)
  .use(xAmzTargetSimpleworkflowserviceRespondactivitytaskcanceled)
  .use(xAmzTargetSimpleworkflowserviceRespondactivitytaskcompleted)
  .use(xAmzTargetSimpleworkflowserviceRespondactivitytaskfailed)
  .use(xAmzTargetSimpleworkflowserviceResponddecisiontaskcompleted)
  .use(xAmzTargetSimpleworkflowserviceSignalworkflowexecution)
  .use(xAmzTargetSimpleworkflowserviceStartworkflowexecution)
  .use(xAmzTargetSimpleworkflowserviceTagresource)
  .use(xAmzTargetSimpleworkflowserviceTerminateworkflowexecution)
  .use(xAmzTargetSimpleworkflowserviceUndeprecateactivitytype)
  .use(xAmzTargetSimpleworkflowserviceUndeprecatedomain)
  .use(xAmzTargetSimpleworkflowserviceUndeprecateworkflowtype)
  .use(xAmzTargetSimpleworkflowserviceUntagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}

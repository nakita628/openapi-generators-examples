import { Elysia } from 'elysia'
import {
  CountSchema,
  CountPendingActivityTasksInputSchema,
  DomainNameSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  PendingTaskCountSchema,
  TaskListSchema,
  TruncatedSchema,
  UnknownResourceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceCountpendingactivitytasksModel } from './model'

export const xAmzTargetSimpleworkflowserviceCountpendingactivitytasks = new Elysia()
  .model({
    Count: CountSchema,
    CountPendingActivityTasksInput: CountPendingActivityTasksInputSchema,
    DomainName: DomainNameSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    PendingTaskCount: PendingTaskCountSchema,
    TaskList: TaskListSchema,
    Truncated: TruncatedSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
  })
  .post(
    '/#X-Amz-Target=SimpleWorkflowService.CountPendingActivityTasks',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSimpleworkflowserviceCountpendingactivitytasksModel.CountPendingActivityTasksHeaders,
      body: 'CountPendingActivityTasksInput',
      response: {
        200: 'PendingTaskCount',
        480: 'UnknownResourceFault',
        481: 'OperationNotPermittedFault',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns the estimated number of activity tasks in the specified task list. The count returned is an approximation and isn't guaranteed to be exact. If you specify a task list that no activity task was ever scheduled in then <code>0</code> is returned.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the <code>taskList.name</code> parameter by using a <code>Condition</code> element with the <code>swf:taskList.name</code> key to allow the action to access only certain task lists.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
        operationId: 'CountPendingActivityTasks',
      },
    },
  )

import { Elysia, t } from 'elysia'
import {
  DataSchema,
  OperationNotPermittedFaultSchema,
  RespondActivityTaskCompletedInputSchema,
  TaskTokenSchema,
  UnknownResourceFaultSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceRespondactivitytaskcompletedModel } from './model'

export const xAmzTargetSimpleworkflowserviceRespondactivitytaskcompleted = new Elysia()
  .model({
    Data: DataSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    RespondActivityTaskCompletedInput: RespondActivityTaskCompletedInputSchema,
    TaskToken: TaskTokenSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
  })
  .post(
    '/#X-Amz-Target=SimpleWorkflowService.RespondActivityTaskCompleted',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetSimpleworkflowserviceRespondactivitytaskcompletedModel.RespondActivityTaskCompletedHeaders,
      body: 'RespondActivityTaskCompletedInput',
      response: { 200: t.Void(), 480: 'UnknownResourceFault', 481: 'OperationNotPermittedFault' },
      detail: {
        tags: [],
        description:
          "<p>Used by workers to tell the service that the <a>ActivityTask</a> identified by the <code>taskToken</code> completed successfully with a <code>result</code> (if provided). The <code>result</code> appears in the <code>ActivityTaskCompleted</code> event in the workflow history.</p> <important> <p>If the requested task doesn't complete successfully, use <a>RespondActivityTaskFailed</a> instead. If the worker finds that the task is canceled through the <code>canceled</code> flag returned by <a>RecordActivityTaskHeartbeat</a>, it should cancel the task, clean up and then call <a>RespondActivityTaskCanceled</a>.</p> </important> <p>A task is considered open from the time that it is scheduled until it is closed. Therefore a task is reported as open while a worker is processing it. A task is closed after it has been specified in a call to RespondActivityTaskCompleted, <a>RespondActivityTaskCanceled</a>, <a>RespondActivityTaskFailed</a>, or the task has <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dg-basic.html#swf-dev-timeout-types\">timed out</a>.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
        operationId: 'RespondActivityTaskCompleted',
      },
    },
  )

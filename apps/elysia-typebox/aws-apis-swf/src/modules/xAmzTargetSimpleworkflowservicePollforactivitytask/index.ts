import { Elysia } from 'elysia'
import {
  ActivityIdSchema,
  ActivityTaskSchema,
  ActivityTypeSchema,
  DataSchema,
  DomainNameSchema,
  EventIdSchema,
  IdentitySchema,
  LimitExceededFaultSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  PollForActivityTaskInputSchema,
  TaskListSchema,
  TaskTokenSchema,
  UnknownResourceFaultSchema,
  VersionSchema,
  WorkflowExecutionSchema,
  WorkflowIdSchema,
  WorkflowRunIdSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowservicePollforactivitytaskModel } from './model'

export const xAmzTargetSimpleworkflowservicePollforactivitytask = new Elysia()
  .model({
    ActivityId: ActivityIdSchema,
    ActivityTask: ActivityTaskSchema,
    ActivityType: ActivityTypeSchema,
    Data: DataSchema,
    DomainName: DomainNameSchema,
    EventId: EventIdSchema,
    Identity: IdentitySchema,
    LimitExceededFault: LimitExceededFaultSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    PollForActivityTaskInput: PollForActivityTaskInputSchema,
    TaskList: TaskListSchema,
    TaskToken: TaskTokenSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    Version: VersionSchema,
    WorkflowExecution: WorkflowExecutionSchema,
    WorkflowId: WorkflowIdSchema,
    WorkflowRunId: WorkflowRunIdSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.PollForActivityTask', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSimpleworkflowservicePollforactivitytaskModel.PollForActivityTaskHeaders,
    body: 'PollForActivityTaskInput',
    response: {
      200: 'ActivityTask',
      480: 'UnknownResourceFault',
      481: 'OperationNotPermittedFault',
      482: 'LimitExceededFault',
    },
    detail: {
      tags: [],
      description:
        "<p>Used by workers to get an <a>ActivityTask</a> from the specified activity <code>taskList</code>. This initiates a long poll, where the service holds the HTTP connection open and responds as soon as a task becomes available. The maximum time the service holds on to the request before responding is 60 seconds. If no task is available within 60 seconds, the poll returns an empty result. An empty result, in this context, means that an ActivityTask is returned, but that the value of taskToken is an empty string. If a task is returned, the worker should use its type to identify and process it correctly.</p> <important> <p>Workers should set their client side socket timeout to at least 70 seconds (10 seconds higher than the maximum time service may hold the poll request).</p> </important> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the <code>taskList.name</code> parameter by using a <code>Condition</code> element with the <code>swf:taskList.name</code> key to allow the action to access only certain task lists.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
      operationId: 'PollForActivityTask',
    },
  })

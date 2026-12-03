import { Elysia } from 'elysia'
import {
  ArnSchema,
  ChildPolicySchema,
  DataSchema,
  DefaultUndefinedFaultSchema,
  DomainNameSchema,
  DurationInSecondsOptionalSchema,
  LimitExceededFaultSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  RunSchema,
  StartWorkflowExecutionInputSchema,
  TagSchema,
  TagListSchema,
  TaskListSchema,
  TaskPrioritySchema,
  TypeDeprecatedFaultSchema,
  UnknownResourceFaultSchema,
  VersionSchema,
  WorkflowExecutionAlreadyStartedFaultSchema,
  WorkflowIdSchema,
  WorkflowRunIdSchema,
  WorkflowTypeSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceStartworkflowexecutionModel } from './model'

export const xAmzTargetSimpleworkflowserviceStartworkflowexecution = new Elysia()
  .model({
    Arn: ArnSchema,
    ChildPolicy: ChildPolicySchema,
    Data: DataSchema,
    DefaultUndefinedFault: DefaultUndefinedFaultSchema,
    DomainName: DomainNameSchema,
    DurationInSecondsOptional: DurationInSecondsOptionalSchema,
    LimitExceededFault: LimitExceededFaultSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    Run: RunSchema,
    StartWorkflowExecutionInput: StartWorkflowExecutionInputSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TaskList: TaskListSchema,
    TaskPriority: TaskPrioritySchema,
    TypeDeprecatedFault: TypeDeprecatedFaultSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    Version: VersionSchema,
    WorkflowExecutionAlreadyStartedFault: WorkflowExecutionAlreadyStartedFaultSchema,
    WorkflowId: WorkflowIdSchema,
    WorkflowRunId: WorkflowRunIdSchema,
    WorkflowType: WorkflowTypeSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.StartWorkflowExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSimpleworkflowserviceStartworkflowexecutionModel.StartWorkflowExecutionHeaders,
    body: 'StartWorkflowExecutionInput',
    response: {
      200: 'Run',
      480: 'UnknownResourceFault',
      481: 'TypeDeprecatedFault',
      482: 'WorkflowExecutionAlreadyStartedFault',
      483: 'LimitExceededFault',
      484: 'OperationNotPermittedFault',
      485: 'DefaultUndefinedFault',
    },
    detail: {
      tags: [],
      description:
        "<p>Starts an execution of the workflow type in the specified domain using the provided <code>workflowId</code> and input data.</p> <p>This action returns the newly started workflow execution.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagList.member.0</code>: The key is <code>swf:tagList.member.0</code>.</p> </li> <li> <p> <code>tagList.member.1</code>: The key is <code>swf:tagList.member.1</code>.</p> </li> <li> <p> <code>tagList.member.2</code>: The key is <code>swf:tagList.member.2</code>.</p> </li> <li> <p> <code>tagList.member.3</code>: The key is <code>swf:tagList.member.3</code>.</p> </li> <li> <p> <code>tagList.member.4</code>: The key is <code>swf:tagList.member.4</code>.</p> </li> <li> <p> <code>taskList</code>: String constraint. The key is <code>swf:taskList.name</code>.</p> </li> <li> <p> <code>workflowType.name</code>: String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code>: String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
      operationId: 'StartWorkflowExecution',
    },
  })

import { Elysia } from 'elysia'
import {
  ArnSchema,
  ChildPolicySchema,
  DescribeWorkflowTypeInputSchema,
  DescriptionSchema,
  DomainNameSchema,
  DurationInSecondsOptionalSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  RegistrationStatusSchema,
  TaskListSchema,
  TaskPrioritySchema,
  TimestampSchema,
  UnknownResourceFaultSchema,
  VersionSchema,
  WorkflowTypeSchema,
  WorkflowTypeConfigurationSchema,
  WorkflowTypeDetailSchema,
  WorkflowTypeInfoSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceDescribeworkflowtypeModel } from './model'

export const xAmzTargetSimpleworkflowserviceDescribeworkflowtype = new Elysia()
  .model({
    Arn: ArnSchema,
    ChildPolicy: ChildPolicySchema,
    DescribeWorkflowTypeInput: DescribeWorkflowTypeInputSchema,
    Description: DescriptionSchema,
    DomainName: DomainNameSchema,
    DurationInSecondsOptional: DurationInSecondsOptionalSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    RegistrationStatus: RegistrationStatusSchema,
    TaskList: TaskListSchema,
    TaskPriority: TaskPrioritySchema,
    Timestamp: TimestampSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    Version: VersionSchema,
    WorkflowType: WorkflowTypeSchema,
    WorkflowTypeConfiguration: WorkflowTypeConfigurationSchema,
    WorkflowTypeDetail: WorkflowTypeDetailSchema,
    WorkflowTypeInfo: WorkflowTypeInfoSchema,
  })
  .post('/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSimpleworkflowserviceDescribeworkflowtypeModel.DescribeWorkflowTypeHeaders,
    body: 'DescribeWorkflowTypeInput',
    response: {
      200: 'WorkflowTypeDetail',
      480: 'UnknownResourceFault',
      481: 'OperationNotPermittedFault',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns information about the specified <i>workflow type</i>. This includes configuration settings specified when the type was registered and other information such as creation date, current status, etc.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>workflowType.name</code>: String constraint. The key is <code>swf:workflowType.name</code>.</p> </li> <li> <p> <code>workflowType.version</code>: String constraint. The key is <code>swf:workflowType.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
      operationId: 'DescribeWorkflowType',
    },
  })

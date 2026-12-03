import { Elysia } from 'elysia'
import {
  CanceledSchema,
  CloseStatusSchema,
  DomainNameSchema,
  ExecutionStatusSchema,
  ExecutionTimeFilterSchema,
  ListOpenWorkflowExecutionsInputSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  PageSizeSchema,
  PageTokenSchema,
  ReverseOrderSchema,
  TagSchema,
  TagFilterSchema,
  TagListSchema,
  TimestampSchema,
  UnknownResourceFaultSchema,
  VersionSchema,
  VersionOptionalSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionFilterSchema,
  WorkflowExecutionInfoSchema,
  WorkflowExecutionInfoListSchema,
  WorkflowExecutionInfosSchema,
  WorkflowIdSchema,
  WorkflowRunIdSchema,
  WorkflowTypeSchema,
  WorkflowTypeFilterSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceListopenworkflowexecutionsModel } from './model'

export const xAmzTargetSimpleworkflowserviceListopenworkflowexecutions = new Elysia()
  .model({
    Canceled: CanceledSchema,
    CloseStatus: CloseStatusSchema,
    DomainName: DomainNameSchema,
    ExecutionStatus: ExecutionStatusSchema,
    ExecutionTimeFilter: ExecutionTimeFilterSchema,
    ListOpenWorkflowExecutionsInput: ListOpenWorkflowExecutionsInputSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ReverseOrder: ReverseOrderSchema,
    Tag: TagSchema,
    TagFilter: TagFilterSchema,
    TagList: TagListSchema,
    Timestamp: TimestampSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    Version: VersionSchema,
    VersionOptional: VersionOptionalSchema,
    WorkflowExecution: WorkflowExecutionSchema,
    WorkflowExecutionFilter: WorkflowExecutionFilterSchema,
    WorkflowExecutionInfo: WorkflowExecutionInfoSchema,
    WorkflowExecutionInfoList: WorkflowExecutionInfoListSchema,
    WorkflowExecutionInfos: WorkflowExecutionInfosSchema,
    WorkflowId: WorkflowIdSchema,
    WorkflowRunId: WorkflowRunIdSchema,
    WorkflowType: WorkflowTypeSchema,
    WorkflowTypeFilter: WorkflowTypeFilterSchema,
  })
  .post(
    '/#X-Amz-Target=SimpleWorkflowService.ListOpenWorkflowExecutions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSimpleworkflowserviceListopenworkflowexecutionsModel.ListOpenWorkflowExecutionsQuery,
      headers:
        XAmzTargetSimpleworkflowserviceListopenworkflowexecutionsModel.ListOpenWorkflowExecutionsHeaders,
      body: 'ListOpenWorkflowExecutionsInput',
      response: {
        200: 'WorkflowExecutionInfos',
        480: 'UnknownResourceFault',
        481: 'OperationNotPermittedFault',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns a list of open workflow executions in the specified domain that meet the filtering criteria. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the nextPageToken returned by the initial call.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not exactly reflect recent updates and changes.</p> </note> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>Constrain the following parameters by using a <code>Condition</code> element with the appropriate keys.</p> <ul> <li> <p> <code>tagFilter.tag</code>: String constraint. The key is <code>swf:tagFilter.tag</code>.</p> </li> <li> <p> <code>typeFilter.name</code>: String constraint. The key is <code>swf:typeFilter.name</code>.</p> </li> <li> <p> <code>typeFilter.version</code>: String constraint. The key is <code>swf:typeFilter.version</code>.</p> </li> </ul> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
        operationId: 'ListOpenWorkflowExecutions',
      },
    },
  )

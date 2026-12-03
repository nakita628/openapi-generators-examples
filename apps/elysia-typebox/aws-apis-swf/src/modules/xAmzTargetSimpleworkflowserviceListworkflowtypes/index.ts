import { Elysia } from 'elysia'
import {
  DescriptionSchema,
  DomainNameSchema,
  ListWorkflowTypesInputSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  PageSizeSchema,
  PageTokenSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
  TimestampSchema,
  UnknownResourceFaultSchema,
  VersionSchema,
  WorkflowTypeSchema,
  WorkflowTypeInfoSchema,
  WorkflowTypeInfoListSchema,
  WorkflowTypeInfosSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceListworkflowtypesModel } from './model'

export const xAmzTargetSimpleworkflowserviceListworkflowtypes = new Elysia()
  .model({
    Description: DescriptionSchema,
    DomainName: DomainNameSchema,
    ListWorkflowTypesInput: ListWorkflowTypesInputSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    RegistrationStatus: RegistrationStatusSchema,
    ReverseOrder: ReverseOrderSchema,
    Timestamp: TimestampSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    Version: VersionSchema,
    WorkflowType: WorkflowTypeSchema,
    WorkflowTypeInfo: WorkflowTypeInfoSchema,
    WorkflowTypeInfoList: WorkflowTypeInfoListSchema,
    WorkflowTypeInfos: WorkflowTypeInfosSchema,
  })
  .post(
    '/#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetSimpleworkflowserviceListworkflowtypesModel.ListWorkflowTypesQuery,
      headers: XAmzTargetSimpleworkflowserviceListworkflowtypesModel.ListWorkflowTypesHeaders,
      body: 'ListWorkflowTypesInput',
      response: {
        200: 'WorkflowTypeInfos',
        480: 'OperationNotPermittedFault',
        481: 'UnknownResourceFault',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns information about workflow types in the specified domain. The results may be split into multiple pages that can be retrieved by making the call repeatedly.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
        operationId: 'ListWorkflowTypes',
      },
    },
  )

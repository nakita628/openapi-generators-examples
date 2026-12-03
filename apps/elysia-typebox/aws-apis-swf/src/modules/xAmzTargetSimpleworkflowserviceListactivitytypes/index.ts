import { Elysia } from 'elysia'
import {
  ActivityTypeSchema,
  ActivityTypeInfoSchema,
  ActivityTypeInfoListSchema,
  ActivityTypeInfosSchema,
  DescriptionSchema,
  DomainNameSchema,
  ListActivityTypesInputSchema,
  NameSchema,
  OperationNotPermittedFaultSchema,
  PageSizeSchema,
  PageTokenSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
  TimestampSchema,
  UnknownResourceFaultSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetSimpleworkflowserviceListactivitytypesModel } from './model'

export const xAmzTargetSimpleworkflowserviceListactivitytypes = new Elysia()
  .model({
    ActivityType: ActivityTypeSchema,
    ActivityTypeInfo: ActivityTypeInfoSchema,
    ActivityTypeInfoList: ActivityTypeInfoListSchema,
    ActivityTypeInfos: ActivityTypeInfosSchema,
    Description: DescriptionSchema,
    DomainName: DomainNameSchema,
    ListActivityTypesInput: ListActivityTypesInputSchema,
    Name: NameSchema,
    OperationNotPermittedFault: OperationNotPermittedFaultSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    RegistrationStatus: RegistrationStatusSchema,
    ReverseOrder: ReverseOrderSchema,
    Timestamp: TimestampSchema,
    UnknownResourceFault: UnknownResourceFaultSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetSimpleworkflowserviceListactivitytypesModel.ListActivityTypesQuery,
      headers: XAmzTargetSimpleworkflowserviceListactivitytypesModel.ListActivityTypesHeaders,
      body: 'ListActivityTypesInput',
      response: {
        200: 'ActivityTypeInfos',
        480: 'OperationNotPermittedFault',
        481: 'UnknownResourceFault',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns information about all activities registered in the specified domain that match the specified name and registration status. The result includes information like creation date, current status of the activity, etc. The results may be split into multiple pages. To retrieve subsequent pages, make the call again using the <code>nextPageToken</code> returned by the initial call.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
        operationId: 'ListActivityTypes',
      },
    },
  )

import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  CreateAccountFailureReasonSchema,
  CreateAccountNameSchema,
  CreateAccountRequestIdSchema,
  CreateAccountStateSchema,
  CreateAccountStatesSchema,
  CreateAccountStatusSchema,
  CreateAccountStatusesSchema,
  InvalidInputExceptionSchema,
  ListCreateAccountStatusRequestSchema,
  ListCreateAccountStatusResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListcreateaccountstatusModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listcreateaccountstatus = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    CreateAccountFailureReason: CreateAccountFailureReasonSchema,
    CreateAccountName: CreateAccountNameSchema,
    CreateAccountRequestId: CreateAccountRequestIdSchema,
    CreateAccountState: CreateAccountStateSchema,
    CreateAccountStates: CreateAccountStatesSchema,
    CreateAccountStatus: CreateAccountStatusSchema,
    CreateAccountStatuses: CreateAccountStatusesSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListCreateAccountStatusRequest: ListCreateAccountStatusRequestSchema,
    ListCreateAccountStatusResponse: ListCreateAccountStatusResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListcreateaccountstatusModel.ListCreateAccountStatusQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListcreateaccountstatusModel.ListCreateAccountStatusHeaders,
      body: 'ListCreateAccountStatusRequest',
      response: {
        200: 'ListCreateAccountStatusResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'InvalidInputException',
        483: 'ServiceException',
        484: 'TooManyRequestsException',
        485: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          "<p>Lists the account creation requests that match the specified status that is currently being tracked for the organization.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListCreateAccountStatus',
      },
    },
  )

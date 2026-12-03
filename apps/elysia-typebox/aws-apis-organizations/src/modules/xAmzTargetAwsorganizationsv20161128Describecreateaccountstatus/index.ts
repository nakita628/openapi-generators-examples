import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  CreateAccountFailureReasonSchema,
  CreateAccountNameSchema,
  CreateAccountRequestIdSchema,
  CreateAccountStateSchema,
  CreateAccountStatusSchema,
  CreateAccountStatusNotFoundExceptionSchema,
  DescribeCreateAccountStatusRequestSchema,
  DescribeCreateAccountStatusResponseSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DescribecreateaccountstatusModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Describecreateaccountstatus = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    CreateAccountFailureReason: CreateAccountFailureReasonSchema,
    CreateAccountName: CreateAccountNameSchema,
    CreateAccountRequestId: CreateAccountRequestIdSchema,
    CreateAccountState: CreateAccountStateSchema,
    CreateAccountStatus: CreateAccountStatusSchema,
    CreateAccountStatusNotFoundException: CreateAccountStatusNotFoundExceptionSchema,
    DescribeCreateAccountStatusRequest: DescribeCreateAccountStatusRequestSchema,
    DescribeCreateAccountStatusResponse: DescribeCreateAccountStatusResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128DescribecreateaccountstatusModel.DescribeCreateAccountStatusHeaders,
      body: 'DescribeCreateAccountStatusRequest',
      response: {
        200: 'DescribeCreateAccountStatusResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'CreateAccountStatusNotFoundException',
        483: 'InvalidInputException',
        484: 'ServiceException',
        485: 'TooManyRequestsException',
        486: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          "<p>Retrieves the current status of an asynchronous request to create an account.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'DescribeCreateAccountStatus',
      },
    },
  )

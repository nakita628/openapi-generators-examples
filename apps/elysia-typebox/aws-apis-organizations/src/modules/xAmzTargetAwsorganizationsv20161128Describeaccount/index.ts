import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountSchema,
  AccountArnSchema,
  AccountIdSchema,
  AccountJoinedMethodSchema,
  AccountNameSchema,
  AccountNotFoundExceptionSchema,
  AccountStatusSchema,
  DescribeAccountRequestSchema,
  DescribeAccountResponseSchema,
  EmailSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128DescribeaccountModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Describeaccount = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    Account: AccountSchema,
    AccountArn: AccountArnSchema,
    AccountId: AccountIdSchema,
    AccountJoinedMethod: AccountJoinedMethodSchema,
    AccountName: AccountNameSchema,
    AccountNotFoundException: AccountNotFoundExceptionSchema,
    AccountStatus: AccountStatusSchema,
    DescribeAccountRequest: DescribeAccountRequestSchema,
    DescribeAccountResponse: DescribeAccountResponseSchema,
    Email: EmailSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsorganizationsv20161128DescribeaccountModel.DescribeAccountHeaders,
    body: 'DescribeAccountRequest',
    response: {
      200: 'DescribeAccountResponse',
      480: 'AccessDeniedException',
      481: 'AccountNotFoundException',
      482: 'AWSOrganizationsNotInUseException',
      483: 'InvalidInputException',
      484: 'ServiceException',
      485: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Retrieves Organizations-related information about the specified account.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      operationId: 'DescribeAccount',
    },
  })

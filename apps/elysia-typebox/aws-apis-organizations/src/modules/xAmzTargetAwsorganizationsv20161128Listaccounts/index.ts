import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountSchema,
  AccountArnSchema,
  AccountIdSchema,
  AccountJoinedMethodSchema,
  AccountNameSchema,
  AccountStatusSchema,
  AccountsSchema,
  EmailSchema,
  InvalidInputExceptionSchema,
  ListAccountsRequestSchema,
  ListAccountsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListaccountsModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listaccounts = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    Account: AccountSchema,
    AccountArn: AccountArnSchema,
    AccountId: AccountIdSchema,
    AccountJoinedMethod: AccountJoinedMethodSchema,
    AccountName: AccountNameSchema,
    AccountStatus: AccountStatusSchema,
    Accounts: AccountsSchema,
    Email: EmailSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListAccountsRequest: ListAccountsRequestSchema,
    ListAccountsResponse: ListAccountsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsorganizationsv20161128ListaccountsModel.ListAccountsQuery,
    headers: XAmzTargetAwsorganizationsv20161128ListaccountsModel.ListAccountsHeaders,
    body: 'ListAccountsRequest',
    response: {
      200: 'ListAccountsResponse',
      480: 'AccessDeniedException',
      481: 'AWSOrganizationsNotInUseException',
      482: 'InvalidInputException',
      483: 'ServiceException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Lists all the accounts in the organization. To request only the accounts in a specified root or organizational unit (OU), use the <a>ListAccountsForParent</a> operation instead.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      operationId: 'ListAccounts',
    },
  })

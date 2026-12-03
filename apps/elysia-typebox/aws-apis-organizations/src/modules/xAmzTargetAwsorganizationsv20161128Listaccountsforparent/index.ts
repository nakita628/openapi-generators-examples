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
  ListAccountsForParentRequestSchema,
  ListAccountsForParentResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ParentIdSchema,
  ParentNotFoundExceptionSchema,
  ServiceExceptionSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListaccountsforparentModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listaccountsforparent = new Elysia()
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
    ListAccountsForParentRequest: ListAccountsForParentRequestSchema,
    ListAccountsForParentResponse: ListAccountsForParentResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ParentId: ParentIdSchema,
    ParentNotFoundException: ParentNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListaccountsforparentModel.ListAccountsForParentQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListaccountsforparentModel.ListAccountsForParentHeaders,
      body: 'ListAccountsForParentRequest',
      response: {
        200: 'ListAccountsForParentResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'InvalidInputException',
        483: 'ParentNotFoundException',
        484: 'ServiceException',
        485: 'TooManyRequestsException',
      },
      detail: {
        tags: [],
        description:
          "<p>Lists the accounts in an organization that are contained by the specified target root or organizational unit (OU). If you specify the root, you get a list of all the accounts that aren't in any OU. If you specify an OU, you get a list of all the accounts in only that OU and not in any child OUs. To get a list of all accounts in the organization, use the <a>ListAccounts</a> operation.</p> <note> <p>Always check the <code>NextToken</code> response parameter for a <code>null</code> value when calling a <code>List*</code> operation. These operations can occasionally return an empty set of results even when there are more results available. The <code>NextToken</code> response parameter value is <code>null</code> <i>only</i> when there are no more results to display.</p> </note> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListAccountsForParent',
      },
    },
  )

import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  InternalErrorExceptionSchema,
  ListMemberAccountsRequestSchema,
  ListMemberAccountsResponseSchema,
  MemberAccountsSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListmemberaccountsModel } from './model'

export const xAmzTargetAwsfms20180101Listmemberaccounts = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    ListMemberAccountsRequest: ListMemberAccountsRequestSchema,
    ListMemberAccountsResponse: ListMemberAccountsResponseSchema,
    MemberAccounts: MemberAccountsSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsfms20180101ListmemberaccountsModel.ListMemberAccountsQuery,
    headers: XAmzTargetAwsfms20180101ListmemberaccountsModel.ListMemberAccountsHeaders,
    body: 'ListMemberAccountsRequest',
    response: {
      200: 'ListMemberAccountsResponse',
      480: 'ResourceNotFoundException',
      481: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        "<p>Returns a <code>MemberAccounts</code> object that lists the member accounts in the administrator's Amazon Web Services organization.</p> <p>Either an Firewall Manager administrator or the organization's management account can make this request.</p>",
      operationId: 'ListMemberAccounts',
    },
  })

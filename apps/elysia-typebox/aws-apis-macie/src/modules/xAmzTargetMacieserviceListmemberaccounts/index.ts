import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListMemberAccountsRequestSchema,
  ListMemberAccountsResultSchema,
  MaxResultsSchema,
  MemberAccountSchema,
  MemberAccountsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetMacieserviceListmemberaccountsModel } from './model'

export const xAmzTargetMacieserviceListmemberaccounts = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListMemberAccountsRequest: ListMemberAccountsRequestSchema,
    ListMemberAccountsResult: ListMemberAccountsResultSchema,
    MaxResults: MaxResultsSchema,
    MemberAccount: MemberAccountSchema,
    MemberAccounts: MemberAccountsSchema,
    NextToken: NextTokenSchema,
  })
  .post('/#X-Amz-Target=MacieService.ListMemberAccounts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetMacieserviceListmemberaccountsModel.ListMemberAccountsQuery,
    headers: XAmzTargetMacieserviceListmemberaccountsModel.ListMemberAccountsHeaders,
    body: 'ListMemberAccountsRequest',
    response: {
      200: 'ListMemberAccountsResult',
      480: 'InternalException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '(Discontinued) Lists all Amazon Macie Classic member accounts for the current Macie Classic administrator account.',
      operationId: 'ListMemberAccounts',
    },
  })

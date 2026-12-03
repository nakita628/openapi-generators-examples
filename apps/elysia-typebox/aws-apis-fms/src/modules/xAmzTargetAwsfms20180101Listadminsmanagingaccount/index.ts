import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AccountIdListSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  ListAdminsManagingAccountRequestSchema,
  ListAdminsManagingAccountResponseSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListadminsmanagingaccountModel } from './model'

export const xAmzTargetAwsfms20180101Listadminsmanagingaccount = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AccountIdList: AccountIdListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListAdminsManagingAccountRequest: ListAdminsManagingAccountRequestSchema,
    ListAdminsManagingAccountResponse: ListAdminsManagingAccountResponseSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwsfms20180101ListadminsmanagingaccountModel.ListAdminsManagingAccountQuery,
      headers:
        XAmzTargetAwsfms20180101ListadminsmanagingaccountModel.ListAdminsManagingAccountHeaders,
      body: 'ListAdminsManagingAccountRequest',
      response: {
        200: 'ListAdminsManagingAccountResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidInputException',
        482: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          'Lists the accounts that are managing the specified Organizations member account. This is useful for any member account so that they can view the accounts who are managing their account. This operation only returns the managing administrators that have the requested account within their <a>AdminScope</a>.',
        operationId: 'ListAdminsManagingAccount',
      },
    },
  )

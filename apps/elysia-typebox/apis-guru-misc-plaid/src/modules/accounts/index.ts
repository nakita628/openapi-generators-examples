import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  AccountBalanceSchema,
  AccountBaseSchema,
  AccountSubtypeSchema,
  AccountTypeSchema,
  AccountsBalanceGetRequestSchema,
  AccountsBalanceGetRequestOptionsSchema,
  AccountsGetRequestSchema,
  AccountsGetRequestOptionsSchema,
  AccountsGetResponseSchema,
  ItemSchema,
  MinLastUpdatedDatetimeSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProductsSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    AccountBalance: AccountBalanceSchema,
    AccountBase: AccountBaseSchema,
    AccountSubtype: AccountSubtypeSchema,
    AccountType: AccountTypeSchema,
    AccountsBalanceGetRequest: AccountsBalanceGetRequestSchema,
    AccountsBalanceGetRequestOptions: AccountsBalanceGetRequestOptionsSchema,
    AccountsGetRequest: AccountsGetRequestSchema,
    AccountsGetRequestOptions: AccountsGetRequestOptionsSchema,
    AccountsGetResponse: AccountsGetResponseSchema,
    Item: ItemSchema,
    MinLastUpdatedDatetime: MinLastUpdatedDatetimeSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    Products: ProductsSchema,
    RequestID: RequestIDSchema,
  })
  .post('/accounts/balance/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountsBalanceGetRequest',
    response: { 200: 'AccountsGetResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve real-time balance data',
      description:
        "The `/accounts/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints may return a balance object, only `/accounts/balance/get` forces the available and current balance fields to be refreshed rather than cached. This endpoint can be used for existing Items that were added via any of Plaid’s other products. This endpoint can be used as long as Link has been initialized with any other product, `balance` itself is not a product that can be used to initialize Link. As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints; if you encounter errors, you may find it necessary to adjust your timeout period when making requests.",
      operationId: 'accountsBalanceGet',
    },
  })
  .post('/accounts/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountsGetRequest',
    response: { 200: 'AccountsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve accounts',
      description:
        "The `/accounts/get` endpoint can be used to retrieve a list of accounts associated with any linked Item. Plaid will only return active bank accounts — that is, accounts that are not closed and are capable of carrying a balance.\nFor items that went through the updated account selection pane, this endpoint only returns accounts that were permissioned by the user when they initially created the Item. If a user creates a new account after the initial link, you can capture this event through the [`NEW_ACCOUNTS_AVAILABLE`](https://plaid.com/docs/api/items/#new_accounts_available) webhook and then use Link's [update mode](https://plaid.com/docs/link/update-mode/) to request that the user share this new account with you.\n\nThis endpoint retrieves cached information, rather than extracting fresh information from the institution. As a result, balances returned may not be up-to-date; for realtime balance information, use `/accounts/balance/get` instead. Note that some information is nullable.",
      operationId: 'accountsGet',
    },
  })

import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  AccountBalanceSchema,
  AccountBaseSchema,
  AccountHolderCategorySchema,
  AccountSubtypeSchema,
  AccountTypeSchema,
  AccountVerificationInsightsSchema,
  AccountVerificationInsightsAccountNumberFormatSchema,
  AccountVerificationInsightsNetworkStatusSchema,
  AccountVerificationInsightsPreviousReturnsSchema,
  AccountsBalanceGetRequestSchema,
  AccountsBalanceGetRequestOptionsSchema,
  AccountsGetRequestSchema,
  AccountsGetRequestOptionsSchema,
  AccountsGetResponseSchema,
  ItemSchema,
  ItemAuthMethodSchema,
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
    AccountHolderCategory: AccountHolderCategorySchema,
    AccountSubtype: AccountSubtypeSchema,
    AccountType: AccountTypeSchema,
    AccountVerificationInsights: AccountVerificationInsightsSchema,
    AccountVerificationInsightsAccountNumberFormat:
      AccountVerificationInsightsAccountNumberFormatSchema,
    AccountVerificationInsightsNetworkStatus: AccountVerificationInsightsNetworkStatusSchema,
    AccountVerificationInsightsPreviousReturns: AccountVerificationInsightsPreviousReturnsSchema,
    AccountsBalanceGetRequest: AccountsBalanceGetRequestSchema,
    AccountsBalanceGetRequestOptions: AccountsBalanceGetRequestOptionsSchema,
    AccountsGetRequest: AccountsGetRequestSchema,
    AccountsGetRequestOptions: AccountsGetRequestOptionsSchema,
    AccountsGetResponse: AccountsGetResponseSchema,
    Item: ItemSchema,
    ItemAuthMethod: ItemAuthMethodSchema,
    MinLastUpdatedDatetime: MinLastUpdatedDatetimeSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    Products: ProductsSchema,
    RequestID: RequestIDSchema,
  })
  .post('/accounts/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountsGetRequest',
    response: { 200: 'AccountsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve accounts',
      description:
        "The `/accounts/get` endpoint can be used to retrieve a list of accounts associated with any linked Item. Plaid will only return active bank accounts -- that is, accounts that are not closed and are capable of carrying a balance.\nTo return new accounts that were created after the user linked their Item, you can listen for the [`NEW_ACCOUNTS_AVAILABLE`](https://plaid.com/docs/api/items/#new_accounts_available) webhook and then use Link's [update mode](https://plaid.com/docs/link/update-mode/) to request that the user share this new account with you.\n\n`/accounts/get` is free to use and retrieves cached information, rather than extracting fresh information from the institution. The balance returned will reflect the balance at the time of the last successful Item update. If the Item is enabled for a regularly updating product, such as Transactions, Investments, or Liabilities, the balance will typically update about once a day, as long as the Item is healthy. If the Item is enabled only for products that do not frequently update, such as Auth or Identity, balance data may be much older.\n\nFor real-time balance information, use the paid endpoints `/accounts/balance/get` or `/signal/evaluate` instead.",
      operationId: 'accountsGet',
    },
  })
  .post('/accounts/balance/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountsBalanceGetRequest',
    response: { 200: 'AccountsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve real-time balance data',
      description:
        "The `/accounts/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints, such as `/accounts/get`, return a balance object,  `/accounts/balance/get` forces the available and current balance fields to be refreshed rather than cached. This endpoint can be used for existing Items that were added via any of Plaid's other products. This endpoint can be used as long as Link has been initialized with any other product; `balance` itself is not a product that can be used to initialize Link. As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\nNote: If you are getting real-time balance for the purpose of assessing the return risk of a proposed ACH transaction, it is recommended to use `/signal/evaluate` instead of `/accounts/balance/get`. `/signal/evaluate` returns the same real-time balance information and also provides access to Signal Rules, which provides no-code transaction business logic configuration, backtesting and recommendations for tuning your transaction acceptance logic, and the ability to easily switch between Balance and Signal Transaction Scores as needed for ultra-low-latency, ML-powered risk assessments. For more details, see the [Balance documentation](https://plaid.com/docs/balance/#balance-integration-options).",
      operationId: 'accountsBalanceGet',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['accounts:read'] }],
    },
  })

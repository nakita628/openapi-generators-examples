import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AddressDataSchema,
  ClientUserIdentitySchema,
  ClientUserIdentityAddressSchema,
  ClientUserIdentityEmailSchema,
  ClientUserIdentityNameSchema,
  ClientUserIdentityPhoneNumberSchema,
  ConsumerReportUserIdentitySchema,
  IDNumberTypeSchema,
  IDNumberValueSchema,
  ItemSchema,
  ItemAuthMethodSchema,
  ItemIdSchema,
  NewUserIDSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProductsSchema,
  ProductsTerminateReasonCodeSchema,
  RefreshResultSchema,
  RequestIDSchema,
  ThirdPartyUserTokenSchema,
  UserCreateRequestSchema,
  UserCreateResponseSchema,
  UserFinancialDataRefreshRequestSchema,
  UserFinancialDataRefreshResponseSchema,
  UserGetRequestSchema,
  UserGetResponseSchema,
  UserGuaranteeLimitsSchema,
  UserIDNumberSchema,
  UserIdentityRemoveRequestSchema,
  UserIdentityRemoveResponseSchema,
  UserItemsAssociateRequestSchema,
  UserItemsAssociateResponseSchema,
  UserItemsGetRequestSchema,
  UserItemsGetResponseSchema,
  UserItemsRemoveRequestSchema,
  UserItemsRemoveResponseSchema,
  UserProductsTerminateRequestSchema,
  UserProductsTerminateResponseSchema,
  UserRemoveRequestSchema,
  UserRemoveResponseSchema,
  UserThirdPartyTokenCreateRequestSchema,
  UserThirdPartyTokenCreateResponseSchema,
  UserThirdPartyTokenRemoveRequestSchema,
  UserThirdPartyTokenRemoveResponseSchema,
  UserTokenSchema,
  UserTransactionsRefreshRequestSchema,
  UserTransactionsRefreshResponseSchema,
  UserTransferLimitAmountSchema,
  UserTransferLimitAmountNullableSchema,
  UserTransferLimitsGetRequestSchema,
  UserTransferLimitsGetResponseSchema,
  UserUpdateRequestSchema,
  UserUpdateResponseSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AddressData: AddressDataSchema,
    ClientUserIdentity: ClientUserIdentitySchema,
    ClientUserIdentityAddress: ClientUserIdentityAddressSchema,
    ClientUserIdentityEmail: ClientUserIdentityEmailSchema,
    ClientUserIdentityName: ClientUserIdentityNameSchema,
    ClientUserIdentityPhoneNumber: ClientUserIdentityPhoneNumberSchema,
    ConsumerReportUserIdentity: ConsumerReportUserIdentitySchema,
    IDNumberType: IDNumberTypeSchema,
    IDNumberValue: IDNumberValueSchema,
    Item: ItemSchema,
    ItemAuthMethod: ItemAuthMethodSchema,
    ItemId: ItemIdSchema,
    NewUserID: NewUserIDSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    Products: ProductsSchema,
    ProductsTerminateReasonCode: ProductsTerminateReasonCodeSchema,
    RefreshResult: RefreshResultSchema,
    RequestID: RequestIDSchema,
    ThirdPartyUserToken: ThirdPartyUserTokenSchema,
    UserCreateRequest: UserCreateRequestSchema,
    UserCreateResponse: UserCreateResponseSchema,
    UserFinancialDataRefreshRequest: UserFinancialDataRefreshRequestSchema,
    UserFinancialDataRefreshResponse: UserFinancialDataRefreshResponseSchema,
    UserGetRequest: UserGetRequestSchema,
    UserGetResponse: UserGetResponseSchema,
    UserGuaranteeLimits: UserGuaranteeLimitsSchema,
    UserIDNumber: UserIDNumberSchema,
    UserIdentityRemoveRequest: UserIdentityRemoveRequestSchema,
    UserIdentityRemoveResponse: UserIdentityRemoveResponseSchema,
    UserItemsAssociateRequest: UserItemsAssociateRequestSchema,
    UserItemsAssociateResponse: UserItemsAssociateResponseSchema,
    UserItemsGetRequest: UserItemsGetRequestSchema,
    UserItemsGetResponse: UserItemsGetResponseSchema,
    UserItemsRemoveRequest: UserItemsRemoveRequestSchema,
    UserItemsRemoveResponse: UserItemsRemoveResponseSchema,
    UserProductsTerminateRequest: UserProductsTerminateRequestSchema,
    UserProductsTerminateResponse: UserProductsTerminateResponseSchema,
    UserRemoveRequest: UserRemoveRequestSchema,
    UserRemoveResponse: UserRemoveResponseSchema,
    UserThirdPartyTokenCreateRequest: UserThirdPartyTokenCreateRequestSchema,
    UserThirdPartyTokenCreateResponse: UserThirdPartyTokenCreateResponseSchema,
    UserThirdPartyTokenRemoveRequest: UserThirdPartyTokenRemoveRequestSchema,
    UserThirdPartyTokenRemoveResponse: UserThirdPartyTokenRemoveResponseSchema,
    UserToken: UserTokenSchema,
    UserTransactionsRefreshRequest: UserTransactionsRefreshRequestSchema,
    UserTransactionsRefreshResponse: UserTransactionsRefreshResponseSchema,
    UserTransferLimitAmount: UserTransferLimitAmountSchema,
    UserTransferLimitAmountNullable: UserTransferLimitAmountNullableSchema,
    UserTransferLimitsGetRequest: UserTransferLimitsGetRequestSchema,
    UserTransferLimitsGetResponse: UserTransferLimitsGetResponseSchema,
    UserUpdateRequest: UserUpdateRequestSchema,
    UserUpdateResponse: UserUpdateResponseSchema,
  })
  .post('/user/transactions/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserTransactionsRefreshRequest',
    response: { 200: 'UserTransactionsRefreshResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Refresh user items for Transactions bundle',
      description:
        '`/user/transactions/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Transactions bundle.\nThis bundle refreshes only the Transactions product data.\nThis endpoint is for clients who use the Transactions Insights bundle and want to proactively update all linked Items under a user.\nThe refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.\n\nThis endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/transactions/refresh` to target all Items for a user instead.',
      operationId: 'userTransactionsRefresh',
    },
  })
  .post('/user/financial_data/refresh', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserFinancialDataRefreshRequest',
    response: { 200: 'UserFinancialDataRefreshResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Refresh user items for Financial-Insights bundle',
      description:
        '`/user/financial_data/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Financial Insights bundle.\nThis bundle refreshes the Transactions and Investments product data.\nThis endpoint is for clients who use the Financial Insights bundle and want to proactively update all linked Items under a user.\nThe refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.\n\nThis endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/financial_data/refresh` to target all Items for a user instead.',
      operationId: 'userFinancialDataRefresh',
    },
  })
  .post('/user/create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.userCreateHeaders,
    body: 'UserCreateRequest',
    response: { 200: 'UserCreateResponse', 201: 'UserCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create user',
      description:
        "For Plaid products and flows that use the user object, `/user/create` provides you a single token to access all data associated with the user. You must call this endpoint before calling `/link/token/create` if you are using any of the following: Plaid Check, Income Verification, Multi-Item Link, or Plaid Protect (Identity). If you are using Plaid Protect Link session scoring, you do not need to call `/user/create` first; Plaid will resolve or create the user when `user.client_user_id` is provided in `/link/token/create`.\nFor customers who began using this endpoint on or after December 10, 2025, this endpoint takes a `client_user_id` and an `identity` object and will return a `user_id`. For customers who began using it before that date, the endpoint takes a `client_user_id` and a `consumer_report_user_identity` object and will return a `user_token` and `user_id`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis).\nIn order to create a Plaid Check Consumer Report for a user, or to use Payment Initiation, Variable Recurring Payments, or Virtual Accounts, the `identity` (new) or `consumer_report_user_identity` (legacy) object must be present. If it is not provided during the `/user/create` call, it can be added later by calling `/user/update`.\n\n\nWhen using Payment Initiation, Variable Recurring Payments, or Virtual Accounts, the `identity` object must contain a `name` and either an email address or a phone number.\n\n\nIn order to generate a Plaid Check Consumer Report, the following `identity` fields, at minimum, are required and must be non-empty: `name`, `date_of_birth`, `emails`, `phone_numbers`, and `addresses` (with at least one email, phone number, and address designated as `primary`). Plaid Check Consumer Reports can only be created for US-based users; the user's address country must be `US`. If creating a report for sharing with a GSE such as Fannie or Freddie, the user's full SSN must be provided via the `id_numbers` field. Providing at least a partial SSN is also strongly recommended for all use cases, since it improves the accuracy of matching user records during compliance processes such as file disclosure, dispute, or security freeze requests.\n\n\nWhen using Plaid Protect, it is highly recommended that you provide an `identity` object to better identify and block fraud across your Link sessions.\n\n\nPlaid will normalize identity fields before storing them and utilize the same identity across different user-based products.",
      operationId: 'userCreate',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['user:write'] }],
    },
  })
  .post('/user/get', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.userGetHeaders,
    body: 'UserGetRequest',
    response: { 200: 'UserGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve user identity and information',
      description:
        'Get user details using a `user_id`. This endpoint only supports users that were created on the new user API flow, without a `user_token`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis).',
      operationId: 'userGet',
    },
  })
  .post('/user/identity/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.userIdentityRemoveHeaders,
    body: 'UserIdentityRemoveRequest',
    response: { 200: 'UserIdentityRemoveResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Remove user identity data',
      description:
        'This endpoint allows customers to explicitly purge identity/PII data provided to Plaid for a given user. This is not exposed to customers by default, as it is meant for special scenarios or requests, but Plaid is obligated to enable customers to delete PII provided to us.',
      operationId: 'userIdentityRemove',
    },
  })
  .post('/user/update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.userUpdateHeaders,
    body: 'UserUpdateRequest',
    response: { 200: 'UserUpdateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Update user information',
      description:
        'This endpoint updates user information for an existing `user_id` or `user_token`. If an existing `user_id` or `user_token` is missing fields required for a given use case (e.g. creating a Consumer Report) use `/user/update` to add values for those fields.\n\nIdentity updates use merge semantics: provided fields overwrite existing ones; omitted fields remain unchanged.',
      operationId: 'userUpdate',
      security: [{ clientId: [], secret: [], plaidVersion: [] }, { oauth2: ['user:write'] }],
    },
  })
  .post('/user/remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UserModel.userRemoveHeaders,
    body: 'UserRemoveRequest',
    response: { 200: 'UserRemoveResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Remove user',
      description:
        '`/user/remove` deletes a `user_id` or `user_token` and associated information, including any Items associated with the user.',
      operationId: 'userRemove',
    },
  })
  .post('/user/products/terminate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserProductsTerminateRequest',
    response: { 200: 'UserProductsTerminateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Terminate products for a user',
      description:
        'Terminates Financial Management, Plaid Protect, and Servicing products associated with a `user_id`. Use this endpoint when offboarding a user or ending their subscriptions. Item access tokens are not required.\n\nFor Financial Management products, including Transactions, Liabilities, and Investments, this endpoint removes each associated Item that contains one of these products. Removal makes the Item inaccessible, initiates deletion of its product data, and terminates its per-Item subscription billing. The entire Item is removed, including access to any other products on that Item. To connect the accounts again, the user must complete Link to create a new Item.\n\nIf the user has at least one associated Item and every associated Item contains a Financial Management product, this endpoint also removes the associated Plaid user. The removed `user_id` can no longer be used to access the user.\n\nFor Plaid Protect, this endpoint terminates Protect products. For Servicing, it cancels the subscription and preserves CRA Items and historical data for future report requests.\n\nTo learn how terminating products affects billing, see [Billing](https://plaid.com/docs/account/billing/#subscription-fee).',
      operationId: 'userProductsTerminate',
    },
  })
  .post('/user/transfer/limits/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserTransferLimitsGetRequest',
    response: { 200: 'UserTransferLimitsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: "Retrieve a user's transfer limits",
      description:
        "Retrieve the user's current Guaranteed ACH per-transaction limit and configured daily, weekly, and monthly ceilings. Amounts are returned as decimal strings in dollars with two decimal places and an ISO currency code. Access to this endpoint must be enabled for your client.",
      operationId: 'userTransferLimitsGet',
    },
  })
  .post('/user/items/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserItemsGetRequest',
    response: { 200: 'UserItemsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get Items associated with a User',
      description:
        'Returns Items associated with a `user_id`, along with their corresponding statuses. Plaid associates an Item with a User when it has been successfully connected within a Link session initialized with that `user_id`.',
      operationId: 'userItemsGet',
    },
  })
  .post('/user/items/associate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserItemsAssociateRequest',
    response: { 200: 'UserItemsAssociateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Associate Items to a User',
      description:
        'Associates Items with a `user_id`. If an Item is already associated with a different `user_id`, calling this endpoint will disassociate it from that User and reassociate it with the target User instead. A single request can associate up to 100 Items.',
      operationId: 'userItemsAssociate',
    },
  })
  .post('/user/items/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserItemsRemoveRequest',
    response: { 200: 'UserItemsRemoveResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Remove Items from a User',
      description:
        "Removes specific Items associated with a user. It is equivalent to calling `/item/remove` on each Item individually, but supports use cases (such as Plaid Check) where access tokens are not available. All specified Items must belong to the user or the entire operation fails. Similar to `/item/remove`, this deletes Item product data and terminates billing on the Item's products. Once removed, Items cannot be reconnected without going through Link again.\nThis endpoint is not intended to remove all data for a user, as it will only remove Items and no other data for the user. If the user has any user-based recurring subscription products (Financial Management, Plaid Protect, or CRA Servicing) and is deleting their account with your product, also call `/user/products/terminate` to end those subscriptions; per-Item billing is already terminated by this endpoint. For a user initiated data deletion request, see the [Consumer Service Center](https://plaid.com/check/consumer-service-center/) to revoke access to data.",
      operationId: 'userItemsRemove',
    },
  })
  .post('/user/third_party_token/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserThirdPartyTokenCreateRequest',
    response: { 200: 'UserThirdPartyTokenCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create a third-party user token',
      description:
        'This endpoint is used to create a third-party user token. This token can be shared with and used by a specified third-party client to access data associated with the user through supported endpoints.\n\nEnsure you store the `third_party_user_token` along with the `user_token` and `third_party_client_id`, as it is not possible to retrieve a previously created `third_party_user_token`.',
      operationId: 'userThirdPartyTokenCreate',
    },
  })
  .post('/user/third_party_token/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserThirdPartyTokenRemoveRequest',
    response: { 200: 'UserThirdPartyTokenRemoveResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Remove a third-party user token',
      description:
        'This endpoint is used to delete a third-party user token. Once removed, the token can no longer be used to access data associated with the user.\n\nAny subsequent calls to retrieve information using the same third-party user token will result in an error stating the third-party user token does not exist.',
      operationId: 'userThirdPartyTokenRemove',
    },
  })

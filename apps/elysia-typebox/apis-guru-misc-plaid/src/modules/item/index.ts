import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  AccessTokenNullableSchema,
  AccountAccessSchema,
  AccountProductAccessSchema,
  AccountProductAccessNullableSchema,
  ActionStateSchema,
  ActivitySchema,
  ActivityTypeSchema,
  ApplicationIDSchema,
  ConnectedApplicationSchema,
  ItemSchema,
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemImportRequestSchema,
  ItemImportRequestOptionsSchema,
  ItemImportRequestUserAuthSchema,
  ItemImportResponseSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemPublicTokenCreateResponseSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemPublicTokenExchangeResponseSchema,
  ItemRemoveRequestSchema,
  ItemRemoveResponseSchema,
  ItemStatusSchema,
  ItemStatusInvestmentsSchema,
  ItemStatusLastWebhookSchema,
  ItemStatusNullableSchema,
  ItemStatusTransactionsSchema,
  ItemWebhookUpdateRequestSchema,
  ItemWebhookUpdateResponseSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProductAccessSchema,
  ProductsSchema,
  RequestIDSchema,
  ScopesSchema,
  ScopesContextSchema,
  ScopesNullableSchema,
  ScopesStateSchema,
} from '../../components/schemas'
import { ItemModel } from './model'

export const item = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    AccessTokenNullable: AccessTokenNullableSchema,
    AccountAccess: AccountAccessSchema,
    AccountProductAccess: AccountProductAccessSchema,
    AccountProductAccessNullable: AccountProductAccessNullableSchema,
    ActionState: ActionStateSchema,
    Activity: ActivitySchema,
    ActivityType: ActivityTypeSchema,
    ApplicationID: ApplicationIDSchema,
    ConnectedApplication: ConnectedApplicationSchema,
    Item: ItemSchema,
    ItemAccessTokenInvalidateRequest: ItemAccessTokenInvalidateRequestSchema,
    ItemAccessTokenInvalidateResponse: ItemAccessTokenInvalidateResponseSchema,
    ItemActivityListRequest: ItemActivityListRequestSchema,
    ItemActivityListResponse: ItemActivityListResponseSchema,
    ItemApplicationListRequest: ItemApplicationListRequestSchema,
    ItemApplicationListResponse: ItemApplicationListResponseSchema,
    ItemApplicationScopesUpdateRequest: ItemApplicationScopesUpdateRequestSchema,
    ItemApplicationScopesUpdateResponse: ItemApplicationScopesUpdateResponseSchema,
    ItemGetRequest: ItemGetRequestSchema,
    ItemGetResponse: ItemGetResponseSchema,
    ItemImportRequest: ItemImportRequestSchema,
    ItemImportRequestOptions: ItemImportRequestOptionsSchema,
    ItemImportRequestUserAuth: ItemImportRequestUserAuthSchema,
    ItemImportResponse: ItemImportResponseSchema,
    ItemPublicTokenCreateRequest: ItemPublicTokenCreateRequestSchema,
    ItemPublicTokenCreateResponse: ItemPublicTokenCreateResponseSchema,
    ItemPublicTokenExchangeRequest: ItemPublicTokenExchangeRequestSchema,
    ItemPublicTokenExchangeResponse: ItemPublicTokenExchangeResponseSchema,
    ItemRemoveRequest: ItemRemoveRequestSchema,
    ItemRemoveResponse: ItemRemoveResponseSchema,
    ItemStatus: ItemStatusSchema,
    ItemStatusInvestments: ItemStatusInvestmentsSchema,
    ItemStatusLastWebhook: ItemStatusLastWebhookSchema,
    ItemStatusNullable: ItemStatusNullableSchema,
    ItemStatusTransactions: ItemStatusTransactionsSchema,
    ItemWebhookUpdateRequest: ItemWebhookUpdateRequestSchema,
    ItemWebhookUpdateResponse: ItemWebhookUpdateResponseSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    ProductAccess: ProductAccessSchema,
    Products: ProductsSchema,
    RequestID: RequestIDSchema,
    Scopes: ScopesSchema,
    ScopesContext: ScopesContextSchema,
    ScopesNullable: ScopesNullableSchema,
    ScopesState: ScopesStateSchema,
  })
  .post('/item/access_token/invalidate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemAccessTokenInvalidateRequest',
    response: { 200: 'ItemAccessTokenInvalidateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Invalidate access_token',
      description:
        'By default, the `access_token` associated with an Item does not expire and should be stored in a persistent, secure manner.\n\nYou can use the `/item/access_token/invalidate` endpoint to rotate the `access_token` associated with an Item. The endpoint returns a new `access_token` and immediately invalidates the previous `access_token`.\n',
      operationId: 'itemAccessTokenInvalidate',
    },
  })
  .post('/item/activity/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemActivityListRequest',
    response: { 200: 'ItemActivityListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List a historical log of user consent events',
      description: 'List a historical log of user consent events',
      operationId: 'itemActivityList',
    },
  })
  .post('/item/application/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemApplicationListRequest',
    response: { 200: 'ItemApplicationListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List a user’s connected applications',
      description: 'List a user’s connected applications',
      operationId: 'itemApplicationList',
    },
  })
  .post('/item/application/scopes/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemApplicationScopesUpdateRequest',
    response: { 200: 'ItemApplicationScopesUpdateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Update the scopes of access for a particular application',
      description:
        'Enable consumers to update product access on selected accounts for an application.',
      operationId: 'itemApplicationScopesUpdate',
    },
  })
  .post('/item/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemGetRequest',
    response: { 200: 'ItemGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve an Item',
      description: 'Returns information about the status of an Item.',
      operationId: 'itemGet',
    },
  })
  .post('/item/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemImportRequest',
    response: { 200: 'ItemImportResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Import Item',
      description:
        '`/item/import` creates an Item via your Plaid Exchange Integration and returns an `access_token`. As part of an `/item/import` request, you will include a User ID (`user_auth.user_id`) and Authentication Token (`user_auth.auth_token`) that enable data aggregation through your Plaid Exchange API endpoints. These authentication principals are to be chosen by you.\n\nUpon creating an Item via `/item/import`, Plaid will automatically begin an extraction of that Item through the Plaid Exchange infrastructure you have already integrated. This will automatically generate the Plaid native account ID for the account the user will switch their direct deposit to (`target_account_id`).',
      operationId: 'itemImport',
    },
  })
  .post('/item/public_token/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPublicTokenCreateRequest',
    response: { 200: 'ItemPublicTokenCreateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Create public token',
      description:
        'Note: As of July 2020, the `/item/public_token/create` endpoint is deprecated. Instead, use `/link/token/create` with an `access_token` to create a Link token for use with [update mode](https://plaid.com/docs/link/update-mode).\n\nIf you need your user to take action to restore or resolve an error associated with an Item, generate a public token with the `/item/public_token/create` endpoint and then initialize Link with that `public_token`.\n\nA `public_token` is one-time use and expires after 30 minutes. You use a `public_token` to initialize Link in [update mode](https://plaid.com/docs/link/update-mode) for a particular Item. You can generate a `public_token` for an Item even if you did not use Link to create the Item originally.\n\nThe `/item/public_token/create` endpoint is **not** used to create your initial `public_token`. If you have not already received an `access_token` for a specific Item, use Link to obtain your `public_token` instead. See the [Quickstart](https://plaid.com/docs/quickstart) for more information.',
      operationId: 'itemCreatePublicToken',
    },
  })
  .post('/item/public_token/exchange', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPublicTokenExchangeRequest',
    response: { 200: 'ItemPublicTokenExchangeResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Exchange public token for an access token',
      description:
        'Exchange a Link `public_token` for an API `access_token`. Link hands off the `public_token` client-side via the `onSuccess` callback once a user has successfully created an Item. The `public_token` is ephemeral and expires after 30 minutes. An `access_token` does not expire, but can be revoked by calling `/item/remove`.\n\nThe response also includes an `item_id` that should be stored with the `access_token`. The `item_id` is used to identify an Item in a webhook. The `item_id` can also be retrieved by making an `/item/get` request.',
      operationId: 'itemPublicTokenExchange',
    },
  })
  .post('/item/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemRemoveRequest',
    response: { 200: 'ItemRemoveResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Remove an Item',
      description:
        "The `/item/remove` endpoint allows you to remove an Item. Once removed, the `access_token`, as well as any processor tokens or bank account tokens associated with the Item, is no longer valid and cannot be used to access any data that was associated with the Item.\n\nNote that in the Development environment, issuing an `/item/remove`  request will not decrement your live credential count. To increase your credential account in Development, contact Support.\n\nAlso note that for certain OAuth-based institutions, an Item removed via `/item/remove` may still show as an active connection in the institution's OAuth permission manager.\n\nAPI versions 2019-05-29 and earlier return a `removed` boolean as part of the response.",
      operationId: 'itemRemove',
    },
  })
  .post('/item/webhook/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemWebhookUpdateRequest',
    response: { 200: 'ItemWebhookUpdateResponse' },
    detail: {
      tags: ['plaid'],
      summary: 'Update Webhook URL',
      description:
        'The POST `/item/webhook/update` allows you to update the webhook URL associated with an Item. This request triggers a [`WEBHOOK_UPDATE_ACKNOWLEDGED`](https://plaid.com/docs/api/items/#webhook_update_acknowledged) webhook to the newly specified webhook URL.',
      operationId: 'itemWebhookUpdate',
    },
  })

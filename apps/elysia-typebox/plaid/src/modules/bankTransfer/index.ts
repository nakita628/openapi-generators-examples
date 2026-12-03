import { Elysia } from 'elysia'
import {
  ACHClassSchema,
  APIClientIDSchema,
  APISecretSchema,
  BankTransferSchema,
  BankTransferAccessTokenSchema,
  BankTransferAmountSchema,
  BankTransferBalanceSchema,
  BankTransferBalanceGetRequestSchema,
  BankTransferBalanceGetResponseSchema,
  BankTransferCancelRequestSchema,
  BankTransferCancelResponseSchema,
  BankTransferCreateRequestSchema,
  BankTransferCreateResponseSchema,
  BankTransferDirectionSchema,
  BankTransferEventSchema,
  BankTransferEventListBankTransferTypeSchema,
  BankTransferEventListDirectionSchema,
  BankTransferEventListRequestSchema,
  BankTransferEventListResponseSchema,
  BankTransferEventSyncRequestSchema,
  BankTransferEventSyncResponseSchema,
  BankTransferEventTypeSchema,
  BankTransferFailureSchema,
  BankTransferGetRequestSchema,
  BankTransferGetResponseSchema,
  BankTransferIDSchema,
  BankTransferIdempotencyKeySchema,
  BankTransferListRequestSchema,
  BankTransferListResponseSchema,
  BankTransferMetadataSchema,
  BankTransferMigrateAccountRequestSchema,
  BankTransferMigrateAccountResponseSchema,
  BankTransferNetworkSchema,
  BankTransferStatusSchema,
  BankTransferSweepSchema,
  BankTransferSweepGetRequestSchema,
  BankTransferSweepGetResponseSchema,
  BankTransferSweepListRequestSchema,
  BankTransferSweepListResponseSchema,
  BankTransferTypeSchema,
  BankTransferUserSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ReceiverDetailsSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { BankTransferModel } from './model'

export const bankTransfer = new Elysia()
  .model({
    ACHClass: ACHClassSchema,
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    BankTransfer: BankTransferSchema,
    BankTransferAccessToken: BankTransferAccessTokenSchema,
    BankTransferAmount: BankTransferAmountSchema,
    BankTransferBalance: BankTransferBalanceSchema,
    BankTransferBalanceGetRequest: BankTransferBalanceGetRequestSchema,
    BankTransferBalanceGetResponse: BankTransferBalanceGetResponseSchema,
    BankTransferCancelRequest: BankTransferCancelRequestSchema,
    BankTransferCancelResponse: BankTransferCancelResponseSchema,
    BankTransferCreateRequest: BankTransferCreateRequestSchema,
    BankTransferCreateResponse: BankTransferCreateResponseSchema,
    BankTransferDirection: BankTransferDirectionSchema,
    BankTransferEvent: BankTransferEventSchema,
    BankTransferEventListBankTransferType: BankTransferEventListBankTransferTypeSchema,
    BankTransferEventListDirection: BankTransferEventListDirectionSchema,
    BankTransferEventListRequest: BankTransferEventListRequestSchema,
    BankTransferEventListResponse: BankTransferEventListResponseSchema,
    BankTransferEventSyncRequest: BankTransferEventSyncRequestSchema,
    BankTransferEventSyncResponse: BankTransferEventSyncResponseSchema,
    BankTransferEventType: BankTransferEventTypeSchema,
    BankTransferFailure: BankTransferFailureSchema,
    BankTransferGetRequest: BankTransferGetRequestSchema,
    BankTransferGetResponse: BankTransferGetResponseSchema,
    BankTransferID: BankTransferIDSchema,
    BankTransferIdempotencyKey: BankTransferIdempotencyKeySchema,
    BankTransferListRequest: BankTransferListRequestSchema,
    BankTransferListResponse: BankTransferListResponseSchema,
    BankTransferMetadata: BankTransferMetadataSchema,
    BankTransferMigrateAccountRequest: BankTransferMigrateAccountRequestSchema,
    BankTransferMigrateAccountResponse: BankTransferMigrateAccountResponseSchema,
    BankTransferNetwork: BankTransferNetworkSchema,
    BankTransferStatus: BankTransferStatusSchema,
    BankTransferSweep: BankTransferSweepSchema,
    BankTransferSweepGetRequest: BankTransferSweepGetRequestSchema,
    BankTransferSweepGetResponse: BankTransferSweepGetResponseSchema,
    BankTransferSweepListRequest: BankTransferSweepListRequestSchema,
    BankTransferSweepListResponse: BankTransferSweepListResponseSchema,
    BankTransferType: BankTransferTypeSchema,
    BankTransferUser: BankTransferUserSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    ReceiverDetails: ReceiverDetailsSchema,
    RequestID: RequestIDSchema,
  })
  .post('/bank_transfer/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferGetRequest',
    response: { 200: 'BankTransferGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) Retrieve a bank transfer',
      description:
        'The `/bank_transfer/get` fetches information about the bank transfer corresponding to the given `bank_transfer_id`.',
      operationId: 'bankTransferGet',
    },
  })
  .post('/bank_transfer/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferCreateRequest',
    response: { 200: 'BankTransferCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) Create a bank transfer',
      description: 'Use the `/bank_transfer/create` endpoint to initiate a new bank transfer.',
      operationId: 'bankTransferCreate',
    },
  })
  .post('/bank_transfer/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferListRequest',
    response: { 200: 'BankTransferListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) List bank transfers',
      description:
        'Use the `/bank_transfer/list` endpoint to see a list of all your bank transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired bank transfers.\n',
      operationId: 'bankTransferList',
    },
  })
  .post('/bank_transfer/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferCancelRequest',
    response: { 200: 'BankTransferCancelResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) Cancel a bank transfer',
      description:
        'Use the `/bank_transfer/cancel` endpoint to cancel a bank transfer.  A transfer is eligible for cancelation if the `cancellable` property returned by `/bank_transfer/get` is `true`.',
      operationId: 'bankTransferCancel',
    },
  })
  .post('/bank_transfer/event/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferEventListRequest',
    response: { 200: 'BankTransferEventListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List bank transfer events',
      description:
        'Use the `/bank_transfer/event/list` endpoint to get a list of Plaid-initiated ACH or bank transfer events based on specified filter criteria. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
      operationId: 'bankTransferEventList',
    },
  })
  .post('/bank_transfer/event/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferEventSyncRequest',
    response: { 200: 'BankTransferEventSyncResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Sync bank transfer events',
      description:
        '`/bank_transfer/event/sync` allows you to request up to the next 25 Plaid-initiated bank transfer events that happened after a specific `event_id`. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
      operationId: 'bankTransferEventSync',
    },
  })
  .post('/bank_transfer/sweep/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferSweepGetRequest',
    response: { 200: 'BankTransferSweepGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) Retrieve a sweep',
      description:
        'The `/bank_transfer/sweep/get` endpoint fetches information about the sweep corresponding to the given `sweep_id`.',
      operationId: 'bankTransferSweepGet',
    },
  })
  .post('/bank_transfer/sweep/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferSweepListRequest',
    response: { 200: 'BankTransferSweepListResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) List sweeps',
      description:
        'The `/bank_transfer/sweep/list` endpoint fetches information about the sweeps matching the given filters.',
      operationId: 'bankTransferSweepList',
    },
  })
  .post('/bank_transfer/balance/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferBalanceGetRequest',
    response: { 200: 'BankTransferBalanceGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) Get balance of your Bank Transfer account',
      description:
        'Use the `/bank_transfer/balance/get` endpoint to see the available balance in your bank transfer account. Debit transfers increase this balance once their status is posted. Credit transfers decrease this balance when they are created.\n\nThe transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.\n\nNote that this endpoint can only be used with FBO accounts, when using Bank Transfers in the Full Service configuration. It cannot be used on your own account when using Bank Transfers in the BTS Platform configuration.',
      operationId: 'bankTransferBalanceGet',
    },
  })
  .post('/bank_transfer/migrate_account', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankTransferMigrateAccountRequest',
    response: { 200: 'BankTransferMigrateAccountResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: '(Deprecated) Migrate account into Bank Transfers',
      description:
        'As an alternative to adding Items via Link, you can also use the `/bank_transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Bank Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/bank_transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid account manager.',
      operationId: 'bankTransferMigrateAccount',
    },
  })

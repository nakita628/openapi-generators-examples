import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  AppliedInvoiceCustomSectionObjectSchema,
  InvoiceCustomSectionInputSchema,
  InvoiceCustomSectionObjectSchema,
  PaginationMetaSchema,
  PaymentMethodReferenceSchema,
  WalletTransactionSchema,
  WalletTransactionConsumptionObjectSchema,
  WalletTransactionConsumptionsSchema,
  WalletTransactionConsumptionsPaginatedSchema,
  WalletTransactionCreateInputSchema,
  WalletTransactionFundingObjectSchema,
  WalletTransactionFundingsSchema,
  WalletTransactionFundingsPaginatedSchema,
  WalletTransactionObjectSchema,
  WalletTransactionPaymentUrlSchema,
  WalletTransactionsSchema,
} from '../../components/schemas'
import { WalletTransactionsModel } from './model'

export const walletTransactions = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    AppliedInvoiceCustomSectionObject: AppliedInvoiceCustomSectionObjectSchema,
    InvoiceCustomSectionInput: InvoiceCustomSectionInputSchema,
    InvoiceCustomSectionObject: InvoiceCustomSectionObjectSchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentMethodReference: PaymentMethodReferenceSchema,
    WalletTransaction: WalletTransactionSchema,
    WalletTransactionConsumptionObject: WalletTransactionConsumptionObjectSchema,
    WalletTransactionConsumptions: WalletTransactionConsumptionsSchema,
    WalletTransactionConsumptionsPaginated: WalletTransactionConsumptionsPaginatedSchema,
    WalletTransactionCreateInput: WalletTransactionCreateInputSchema,
    WalletTransactionFundingObject: WalletTransactionFundingObjectSchema,
    WalletTransactionFundings: WalletTransactionFundingsSchema,
    WalletTransactionFundingsPaginated: WalletTransactionFundingsPaginatedSchema,
    WalletTransactionObject: WalletTransactionObjectSchema,
    WalletTransactionPaymentUrl: WalletTransactionPaymentUrlSchema,
    WalletTransactions: WalletTransactionsSchema,
  })
  .post('/wallet_transactions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletTransactionCreateInput',
    response: {
      200: 'WalletTransactions',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Top up a wallet',
      description: 'This endpoint is used to top-up an active wallet.',
      operationId: 'createWalletTransaction',
    },
  })
  .get('/wallet_transactions/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletTransactionsModel.findWalletTransactionParams,
    response: {
      200: 'WalletTransaction',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Retrieve a wallet transaction',
      description: 'This endpoint is used to retrieve a specific wallet transaction.',
      operationId: 'findWalletTransaction',
    },
  })
  .post('/wallet_transactions/:lago_id/payment_url', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletTransactionsModel.walletTransactionPaymentUrlParams,
    response: {
      200: 'WalletTransactionPaymentUrl',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Generate a payment URL',
      description: 'This endpoint generates a checkout link for a specific wallet transaction.',
      operationId: 'walletTransactionPaymentUrl',
    },
  })
  .get('/wallet_transactions/:lago_id/consumptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletTransactionsModel.findAllWalletTransactionConsumptionsParams,
    query: WalletTransactionsModel.findAllWalletTransactionConsumptionsQuery,
    response: {
      200: 'WalletTransactionConsumptionsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'List all consumptions for a wallet transaction',
      description:
        'This endpoint is used to list all consumption records for an inbound wallet transaction. It shows how the credits from this inbound transaction were consumed by outbound transactions. Only available for traceable wallets.',
      operationId: 'findAllWalletTransactionConsumptions',
    },
  })
  .get('/wallet_transactions/:lago_id/fundings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletTransactionsModel.findAllWalletTransactionFundingsParams,
    query: WalletTransactionsModel.findAllWalletTransactionFundingsQuery,
    response: {
      200: 'WalletTransactionFundingsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'List all fundings for a wallet transaction',
      description:
        'This endpoint is used to list all funding records for an outbound wallet transaction. It shows which inbound transactions funded this outbound transaction. Only available for traceable wallets.',
      operationId: 'findAllWalletTransactionFundings',
    },
  })

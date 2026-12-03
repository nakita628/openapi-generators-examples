import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  AppliedInvoiceCustomSectionObjectSchema,
  CurrencySchema,
  InvoiceCustomSectionInputSchema,
  InvoiceCustomSectionObjectSchema,
  MetadataInputSchema,
  MetadataObjectSchema,
  PaginationMetaSchema,
  PaymentMethodReferenceSchema,
  PaymentTermObjectSchema,
  WalletSchema,
  WalletBaseInputSchema,
  WalletCreateInputSchema,
  WalletFeeTypeEnumSchema,
  WalletMetadataResponseSchema,
  WalletObjectSchema,
  WalletRecurringTransactionRuleSchema,
  WalletTransactionObjectSchema,
  WalletTransactionsSchema,
  WalletTransactionsPaginatedSchema,
  WalletUpdateInputSchema,
  WalletsPaginatedSchema,
} from '../../components/schemas'
import { WalletsModel } from './model'

export const wallets = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    AppliedInvoiceCustomSectionObject: AppliedInvoiceCustomSectionObjectSchema,
    Currency: CurrencySchema,
    InvoiceCustomSectionInput: InvoiceCustomSectionInputSchema,
    InvoiceCustomSectionObject: InvoiceCustomSectionObjectSchema,
    MetadataInput: MetadataInputSchema,
    MetadataObject: MetadataObjectSchema,
    PaginationMeta: PaginationMetaSchema,
    PaymentMethodReference: PaymentMethodReferenceSchema,
    PaymentTermObject: PaymentTermObjectSchema,
    Wallet: WalletSchema,
    WalletBaseInput: WalletBaseInputSchema,
    WalletCreateInput: WalletCreateInputSchema,
    WalletFeeTypeEnum: WalletFeeTypeEnumSchema,
    WalletMetadataResponse: WalletMetadataResponseSchema,
    WalletObject: WalletObjectSchema,
    WalletRecurringTransactionRule: WalletRecurringTransactionRuleSchema,
    WalletTransactionObject: WalletTransactionObjectSchema,
    WalletTransactions: WalletTransactionsSchema,
    WalletTransactionsPaginated: WalletTransactionsPaginatedSchema,
    WalletUpdateInput: WalletUpdateInputSchema,
    WalletsPaginated: WalletsPaginatedSchema,
  })
  .get('/wallets', ({ query }) => { throw new Error('Not implemented') }, {
    query: WalletsModel.findAllWalletsQuery,
    response: {
      200: 'WalletsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'List all wallets',
      description: 'This endpoint is used to list all wallets with prepaid credits.',
      operationId: 'findAllWallets',
    },
  })
  .post('/wallets', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'WalletCreateInput',
    response: {
      200: 'Wallet',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Create a wallet',
      description: 'This endpoint is used to create a wallet with prepaid credits.',
      operationId: 'createWallet',
    },
  })
  .get('/wallets/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.findWalletParams,
    response: {
      200: 'Wallet',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Retrieve a wallet',
      description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
      operationId: 'findWallet',
    },
  })
  .put('/wallets/:lago_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.updateWalletParams,
    body: 'WalletUpdateInput',
    response: {
      200: 'Wallet',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Update a wallet',
      description:
        'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
      operationId: 'updateWallet',
    },
  })
  .delete('/wallets/:lago_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.destroyWalletParams,
    response: {
      200: 'Wallet',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Terminate a wallet',
      description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
      operationId: 'destroyWallet',
    },
  })
  .post('/wallets/:lago_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.replaceWalletMetadataParams,
    body: 'WalletMetadataResponse',
    response: {
      200: 'WalletMetadataResponse',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Replace wallet metadata',
      description:
        'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      operationId: 'replaceWalletMetadata',
    },
  })
  .delete('/wallets/:lago_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.deleteAllWalletMetadataParams,
    response: {
      200: 'WalletMetadataResponse',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Delete all wallet metadata',
      description: 'This endpoint removes all metadata from a wallet.',
      operationId: 'deleteAllWalletMetadata',
    },
  })
  .patch('/wallets/:lago_id/metadata', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.mergeWalletMetadataParams,
    body: 'WalletMetadataResponse',
    response: {
      200: 'WalletMetadataResponse',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Merge wallet metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      operationId: 'mergeWalletMetadata',
    },
  })
  .delete('/wallets/:lago_id/metadata/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.deleteWalletMetadataKeyParams,
    response: {
      200: 'WalletMetadataResponse',
      401: 'ApiErrorUnauthorized',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a wallet.',
      operationId: 'deleteWalletMetadataKey',
    },
  })
  .get('/wallets/:lago_id/wallet_transactions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletsModel.findAllWalletTransactionsParams,
    query: WalletsModel.findAllWalletTransactionsQuery,
    response: {
      200: 'WalletTransactionsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['wallets'],
      summary: 'List all wallet transactions',
      description: 'This endpoint is used to list all wallet transactions.',
      operationId: 'findAllWalletTransactions',
    },
  })

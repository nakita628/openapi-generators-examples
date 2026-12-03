import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  WalletsPaginatedSchema,
  WalletSchema,
  WalletUpdateInputSchema,
  WalletMetadataResponseSchema,
  WalletCreateInputSchema,
  WalletTransactionsPaginatedSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const walletsHandler = new Hono()
  .get(
    '/wallets',
    describeRoute({
      tags: ['wallets'],
      summary: 'List all wallets',
      description: 'This endpoint is used to list all wallets with prepaid credits.',
      operationId: 'findAllWallets',
      responses: {
        '200': {
          description: 'Wallets',
          content: { 'application/json': { schema: resolver(WalletsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'billing_entity_codes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallets',
    describeRoute({
      tags: ['wallets'],
      summary: 'Create a wallet',
      description: 'This endpoint is used to create a wallet with prepaid credits.',
      operationId: 'createWallet',
      responses: {
        '200': {
          description: 'Wallet created',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', WalletCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallets/:lago_id',
    describeRoute({
      tags: ['wallets'],
      summary: 'Retrieve a wallet',
      description: 'This endpoint is used to retrieve an existing wallet with prepaid credits.',
      operationId: 'findWallet',
      responses: {
        '200': {
          description: 'Wallet',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/wallets/:lago_id',
    describeRoute({
      tags: ['wallets'],
      summary: 'Update a wallet',
      description:
        'This endpoint is used to update an existing wallet with prepaid credits. A terminated wallet cannot be updated and returns a `422` error.',
      operationId: 'updateWallet',
      responses: {
        '200': {
          description: 'Wallet updated',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator('json', WalletUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wallets/:lago_id',
    describeRoute({
      tags: ['wallets'],
      summary: 'Terminate a wallet',
      description: 'This endpoint is used to terminate an existing wallet with prepaid credits.',
      operationId: 'destroyWallet',
      responses: {
        '200': {
          description: 'Wallet terminated',
          content: { 'application/json': { schema: resolver(WalletSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallets/:lago_id/metadata',
    describeRoute({
      tags: ['wallets'],
      summary: 'Replace wallet metadata',
      description:
        'This endpoint replaces all existing metadata on a wallet with the provided key-value pairs.\nAny existing metadata keys not included in the request will be removed.',
      operationId: 'replaceWalletMetadata',
      responses: {
        '200': {
          description: 'Wallet metadata replaced',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wallets/:lago_id/metadata',
    describeRoute({
      tags: ['wallets'],
      summary: 'Delete all wallet metadata',
      description: 'This endpoint removes all metadata from a wallet.',
      operationId: 'deleteAllWalletMetadata',
      responses: {
        '200': {
          description: 'Wallet metadata deleted',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wallets/:lago_id/metadata',
    describeRoute({
      tags: ['wallets'],
      summary: 'Merge wallet metadata',
      description:
        'This endpoint merges the provided metadata with existing metadata on the wallet.\nExisting keys not in the request are preserved. New keys are added, existing keys are updated.',
      operationId: 'mergeWalletMetadata',
      responses: {
        '200': {
          description: 'Wallet metadata merged',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator('json', WalletMetadataResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wallets/:lago_id/metadata/:key',
    describeRoute({
      tags: ['wallets'],
      summary: 'Delete a metadata key',
      description: 'This endpoint removes a single metadata key from a wallet.',
      operationId: 'deleteWalletMetadataKey',
      responses: {
        '200': {
          description: 'Metadata key deleted',
          content: { 'application/json': { schema: resolver(WalletMetadataResponseSchema) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({
        lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        key: z.string().meta({ examples: ['external_id'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/wallets/:lago_id/wallet_transactions',
    describeRoute({
      tags: ['wallets'],
      summary: 'List all wallet transactions',
      description: 'This endpoint is used to list all wallet transactions.',
      operationId: 'findAllWalletTransactions',
      responses: {
        '200': {
          description: 'Wallet transactions',
          content: { 'application/json': { schema: resolver(WalletTransactionsPaginatedSchema) } },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['pending'] })
          .exactOptional(),
        transaction_status: z
          .string()
          .meta({ examples: ['purchased'] })
          .exactOptional(),
        transaction_type: z
          .string()
          .meta({ examples: ['inbound'] })
          .exactOptional(),
        'metadata[key]': z
          .string()
          .meta({ examples: ['someValue'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

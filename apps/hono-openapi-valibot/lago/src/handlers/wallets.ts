import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          'billing_entity_codes[]': v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: [['billing_entity_code_1', 'billing_entity_code_2']] }),
          ),
        }),
      ),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
        key: v.pipe(v.string(), v.metadata({ examples: ['external_id'] })),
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
      v.object({
        lago_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['pending'] })),
          transaction_status: v.pipe(v.string(), v.metadata({ examples: ['purchased'] })),
          transaction_type: v.pipe(v.string(), v.metadata({ examples: ['inbound'] })),
          'metadata[key]': v.pipe(v.string(), v.metadata({ examples: ['someValue'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

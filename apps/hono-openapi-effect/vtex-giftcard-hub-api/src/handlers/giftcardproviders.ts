import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  CreateGiftCardCancellationTransactionRequestSchema,
  CreateGiftCardTransactionRequestSchema,
  CreateGiftCardinGiftCardProviderRequestSchema,
  CreateUpdateGiftCardProviderbyIDRequestSchema,
  GetGiftCardfromGiftCardProviderRequestSchema,
} from '../components'

export const giftcardprovidersHandler = new Hono()
  .get(
    '/giftcardproviders',
    describeRoute({
      deprecated: false,
      description: 'Returns a collection of giftcard providers from a store.',
      operationId: 'ListAllGiftCardProviders',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      security: [],
      summary: 'List All GiftCard Providers',
      tags: ['Provider'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'rest-range': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('resources=0-49')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/giftcardproviders/:giftCardProviderID',
    describeRoute({
      deprecated: false,
      description: 'Create or update a giftcard provider from a store.',
      operationId: 'Create/UpdateGiftCardProviderbyID',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create/Update GiftCard Provider by ID',
      tags: ['Provider'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateUpdateGiftCardProviderbyIDRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/giftcardproviders/:giftCardProviderID',
    describeRoute({
      deprecated: false,
      description: 'Delete a giftcard provider from a store.',
      operationId: 'DeleteGiftCardProviderbyID',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
        '404': { description: 'O provider não existe.\n' },
      },
      summary: 'Delete GiftCard Provider by ID',
      tags: ['Provider'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards',
    describeRoute({
      deprecated: false,
      description: 'Creates a giftcard in a giftcard provider.',
      operationId: 'CreateGiftCardinGiftCardProvider',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create GiftCard in GiftCard Provider',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateGiftCardinGiftCardProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/_search',
    describeRoute({
      deprecated: false,
      description: 'Returns all giftcards from a giftcard provider according to the filters.',
      operationId: 'GetGiftCardfromGiftCardProvider',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard from GiftCard Provider',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert example here')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
          'rest-range': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('resources=0-49')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GetGiftCardfromGiftCardProviderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID',
    describeRoute({
      deprecated: false,
      description: 'Returns a specific giftcard from a giftcard provider.',
      operationId: 'GetGiftCardfromGiftCardProviderbyID',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard from GiftCard Provider by ID',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    describeRoute({
      deprecated: false,
      description: 'Return all transaction from a giftcard.',
      operationId: 'ListAllGiftCardTransactions',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'List All GiftCard Transactions',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    describeRoute({
      deprecated: false,
      description: 'Creates a transaction to a giftcard.',
      operationId: 'CreateGiftCardTransaction',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create GiftCard Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    describeRoute({
      deprecated: false,
      description: 'Returns a collection of cancellation transactions from a giftcard.',
      operationId: 'ListAllGiftCardCancellationTransactions',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'List All GiftCard Cancellation Transactions',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/cancellations',
    describeRoute({
      deprecated: false,
      description: 'Creates a cancellation transaction to a giftcard.',
      operationId: 'CreateGiftCardCancellationTransaction',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create GiftCard Cancellation Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(CreateGiftCardCancellationTransactionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    describeRoute({
      deprecated: false,
      description: 'Returns a collection of settlement transactions from a giftcard.',
      operationId: 'ListAllGiftCardSettlementTransactions',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'List All GiftCard Settlement Transactions',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:tId/settlements',
    describeRoute({
      deprecated: false,
      description: 'Creates a settlement transaction to a giftcard.',
      operationId: 'CreateGiftCardSettlementTransaction',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create GiftCard Settlement Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('b47690'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID',
    describeRoute({
      deprecated: false,
      description: 'Returns a specific transaction from a giftcard.',
      operationId: 'GetGiftCardTransactionbyID',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard Transaction by ID',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b47690')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/authorization',
    describeRoute({
      deprecated: false,
      description: 'Returns the transaction authorization info.',
      operationId: 'GetGiftCardAuthorizationTransaction',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard Authorization Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('b47690')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcardproviders/:giftCardProviderId',
    describeRoute({
      deprecated: false,
      description: 'Returns a giftcard provider from a store.',
      operationId: 'GetGiftCardProviderbyID',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
          headers: {},
        },
        '404': { description: 'O provider não existe.\n' },
      },
      summary: 'Get GiftCard Provider by ID',
      tags: ['Provider'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'x-vtex-api-appkey': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppKey}}')),
          ),
          'x-vtex-api-apptoken': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('{{X-VTEX-API-AppToken}}')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

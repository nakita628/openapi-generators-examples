import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CancelGiftCardTransactionRequestSchema,
  CreateGiftCardRequestSchema,
  CreateGiftCardTransactionRequestSchema,
  GetGiftCardusingJSONRequestSchema,
  SettleGiftCardTransactionRequestSchema,
  ResponseSchema,
  Response2Schema,
  Response3Schema,
  Response5Schema,
  Response6Schema,
  Response7Schema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const giftcardsHandler = new Hono()
  .post(
    '/giftcards',
    describeRoute({
      deprecated: false,
      description: 'Creates a GiftCard for a specific user',
      operationId: 'CreateGiftCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                balance: 0,
                caption: 'Programa Vtex Fidelidade',
                emissionDate: '2014-04-24T20:22:58.163',
                expiringDate: '2016-01-01T00:00:00',
                id: '954',
                redemptionCode: '***********ASDQ',
                redemptionToken: '32ScL57220Vapb8pc50HJ3mWH1cl1L8x',
                relationName: 'cardName',
                transactions: { href: 'cards/954/transactions' },
              },
              schema: resolver(toStandardSchemaV1(ResponseSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create GiftCard',
      tags: ['Gift Card'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'x-vtex-api-appkey': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppKey}}' })),
          'x-vtex-api-apptoken': Type.Optional(Type.String({ default: '{{X-VTEX-API-AppToken}}' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateGiftCardRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/_search',
    describeRoute({
      deprecated: false,
      description: 'Returns the giftcards based on the cart data.',
      operationId: 'GetGiftCardusingJSON',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                items: [
                  { _self: { href: 'cards/589' }, id: '589' },
                  { _self: { href: 'cards/590' }, id: '590' },
                  { _self: { href: 'cards/591' }, id: '591' },
                  { _self: { href: 'cards/592' }, id: '592' },
                ],
                paging: { page: 0, pages: 1, perPage: 10, total: 4 },
              },
              schema: resolver(toStandardSchemaV1(Response2Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard using JSON',
      tags: ['Gift Card'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          'rest-range': Type.Optional(Type.String({ default: 'giftcard=0-49' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GetGiftCardusingJSONRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID',
    describeRoute({
      deprecated: false,
      description: 'Returns associated data for a specified giftcardId.',
      operationId: 'GetGiftCardbyID',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                balance: 0,
                caption: 'Programa Vtex Fidelidade',
                emissionDate: '2014-04-24T20:22:58.163',
                expiringDate: '2016-01-01T00:00:00',
                id: '954',
                redemptionCode: '***********ASDQ',
                redemptionToken: '32ScL57220Vapb8pc50HJ3mWH1cl1L8x',
                relationName: 'cardName',
                transactions: { href: 'cards/954/transactions' },
              },
              schema: resolver(toStandardSchemaV1(ResponseSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard by ID',
      tags: ['Gift Card'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ giftCardID: Type.Optional(Type.String({ default: '2' })) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions',
    describeRoute({
      deprecated: false,
      description: 'Returns all transaction of a giftcard.',
      operationId: 'GetGiftCardTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                { _self: { href: 'cards/890/transactions/268' }, id: '268' },
                { _self: { href: 'cards/890/transactions/269' }, id: '269' },
                { _self: { href: 'cards/890/transactions/270' }, id: '270' },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(Response3Schema))),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard Transactions',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ giftCardID: Type.Optional(Type.String({ default: '2' })) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions',
    describeRoute({
      deprecated: false,
      description: 'Register a new giftcard transaction and authorize the item reservation.',
      operationId: 'CreateGiftCardTransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                _self: { href: 'providers/VtexGiftCardProvider/cards/890/transactions/2451' },
                id: '2541',
              },
              schema: resolver(toStandardSchemaV1(Response3Schema)),
            },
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
      toStandardSchemaV1(Type.Object({ giftCardID: Type.Optional(Type.String({ default: '7' })) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID',
    describeRoute({
      deprecated: false,
      description: '',
      operationId: 'GetGiftCardTransactionbyID',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                date: '2016-01-01T00:00:00',
                description: 'CrC)dito relacionado a compra 10281230-01',
                redemptionMode: 'redemptionToken',
                value: 123.4,
              },
              schema: resolver(toStandardSchemaV1(Response5Schema)),
            },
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
      toStandardSchemaV1(
        Type.Object({
          giftCardID: Type.Optional(Type.String({ default: '6' })),
          transactionID: Type.Optional(Type.String({ default: 'b47690' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    describeRoute({
      deprecated: false,
      description: 'Returns the giftcard transaction authorizations.',
      operationId: 'GetTransactionAuthorizations',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                date: '2016-01-01T00:00:00',
                oid: '7cf8d7970e1c81d05620e46cceb6819f',
                value: 123.4,
              },
              schema: resolver(toStandardSchemaV1(Response6Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Transaction Authorizations',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          giftCardID: Type.Optional(Type.String({ default: '6' })),
          transactionID: Type.Optional(Type.String({ default: 'b47690' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    describeRoute({
      deprecated: false,
      description: 'Returns the giftcard transaction cancellations.',
      operationId: 'GetTransactionCancellations',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  date: '2016-04-06T00:00:00',
                  id: '239d35b430fc75379db966c1d3670c6f',
                  value: 13.4,
                },
                {
                  date: '2016-05-06T00:00:00',
                  id: '49f0bad299687c62334182178bfd75d8',
                  value: 10.4,
                },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(Response7Schema))),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Transaction Cancellations',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          giftCardID: Type.Optional(Type.String({ default: '6' })),
          transactionID: Type.Optional(Type.String({ default: 'b47690' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    describeRoute({
      deprecated: false,
      description:
        'Creates a cancellation in the transaction. Cancel a item reservation or create a refund.',
      operationId: 'CancelGiftCardTransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                date: '2016-04-06T00:00:00',
                oid: '239d35b430fc75379db966c1d3670c6f',
                value: 13.4,
              },
              schema: resolver(toStandardSchemaV1(Response6Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Cancel GiftCard Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          giftCardID: Type.Optional(Type.String({ default: '6' })),
          transactionID: Type.Optional(Type.String({ default: 'b476900c' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CancelGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    describeRoute({
      deprecated: false,
      description: 'Returns the giftcard transaction settlements.',
      operationId: 'GetTransactionSettlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  date: '2016-04-06T00:00:00',
                  oid: 'b8e0c606b2fe543e5b0e639575cd9723',
                  value: 17.4,
                },
                { date: '2016-05-06T00:00:00', oid: '6cb6cd63c16e219b1eee61f2', value: 10.4 },
              ],
              schema: resolver(toStandardSchemaV1(Type.Array(Response6Schema))),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get Transaction Settlements',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          giftCardID: Type.Optional(Type.String({ default: '7' })),
          transactionID: Type.Optional(Type.String({ default: 'b47690' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    describeRoute({
      deprecated: false,
      description: 'Creates a giftcard transaction settlement.',
      operationId: 'SettleGiftCardTransaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                date: '2016-04-06T00:00:00',
                oid: 'b8e0c606b2fe543e5b0e639575cd9723',
                value: 17.4,
              },
              schema: resolver(toStandardSchemaV1(Response6Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Settle GiftCard Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          giftCardID: Type.Optional(Type.String({ default: '6' })),
          transactionID: Type.Optional(Type.String({ default: 'b47690' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettleGiftCardTransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

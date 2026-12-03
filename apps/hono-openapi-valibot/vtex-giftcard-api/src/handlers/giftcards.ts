import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(ResponseSchema),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
        'x-vtex-api-appkey': v.optional(v.string(), '{{X-VTEX-API-AppKey}}'),
        'x-vtex-api-apptoken': v.optional(v.string(), '{{X-VTEX-API-AppToken}}'),
      }),
    ),
    validator('json', CreateGiftCardRequestSchema),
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
              schema: resolver(Response2Schema),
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
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
        'rest-range': v.optional(v.string(), 'giftcard=0-49'),
      }),
    ),
    validator('json', GetGiftCardusingJSONRequestSchema),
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
              schema: resolver(ResponseSchema),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard by ID',
      tags: ['Gift Card'],
    }),
    validator('param', v.object({ giftCardID: v.optional(v.string(), '2') })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
              schema: resolver(v.array(Response3Schema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Get GiftCard Transactions',
      tags: ['Transaction'],
    }),
    validator('param', v.object({ giftCardID: v.optional(v.string(), '2') })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
              schema: resolver(Response3Schema),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Create GiftCard Transaction',
      tags: ['Transaction'],
    }),
    validator('param', v.object({ giftCardID: v.optional(v.string(), '7') })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', CreateGiftCardTransactionRequestSchema),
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
              schema: resolver(Response5Schema),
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
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
              schema: resolver(Response6Schema),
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
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
              schema: resolver(v.array(Response7Schema)),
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
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
              schema: resolver(Response6Schema),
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
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b476900c'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', CancelGiftCardTransactionRequestSchema),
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
              schema: resolver(v.array(Response6Schema)),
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
      v.object({
        giftCardID: v.optional(v.string(), '7'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
              schema: resolver(Response6Schema),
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
      v.object({
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', SettleGiftCardTransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

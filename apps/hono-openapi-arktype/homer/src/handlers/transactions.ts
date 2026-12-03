import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SearchObjectSchema,
  TransactionSessionRequestSchema,
  CallListResponseSchema,
  MessageListResponseSchema,
  QosResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  NotFoundResponse,
  ServerErrorResponse,
} from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Transaction search (simple filters)',
      operationId: 'transactionsList',
      responses: {
        '200': {
          description: 'Transactions list',
          content: {
            'application/json': {
              schema: resolver(CallListResponseSchema),
              example: {
                data: {
                  items: [
                    {
                      id: 123,
                      sid: 'abc-123',
                      src_ip: '127.0.0.1',
                      dst_ip: '127.0.0.1',
                      method: 'INVITE',
                      storage_lake: 'homer_lake_hot',
                      storage_volume: 'hot',
                    },
                  ],
                  keys: [
                    'id',
                    'sid',
                    'src_ip',
                    'dst_ip',
                    'method',
                    'storage_lake',
                    'storage_volume',
                  ],
                },
                meta: { pagination: { limit: 50, total: 1 } },
              },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator(
      'query',
      type({
        'from?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[transaction_id]?': 'string',
        'filter[src_ip]?': 'string',
        'filter[dst_ip]?': 'string',
        'filter[protocol]?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter[method]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/search',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Advanced transaction search',
      operationId: 'transactionsSearch',
      responses: {
        '200': {
          description: 'Transactions list',
          content: { 'application/json': { schema: resolver(CallListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', SearchObjectSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/messages',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Transaction messages',
      operationId: 'transactionMessagesList',
      responses: {
        '200': {
          description: 'Messages',
          content: { 'application/json': { schema: resolver(MessageListResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', TransactionSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactions/qos',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Transaction QoS',
      operationId: 'transactionQosGet',
      responses: {
        '200': {
          description: 'QoS',
          content: { 'application/json': { schema: resolver(QosResponseSchema) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', TransactionSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

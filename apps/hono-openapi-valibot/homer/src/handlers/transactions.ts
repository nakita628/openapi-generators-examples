import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          from: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          to: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          'page[limit]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          'page[cursor]': v.string(),
          sort: v.string(),
          'filter[transaction_id]': v.string(),
          'filter[src_ip]': v.string(),
          'filter[dst_ip]': v.string(),
          'filter[protocol]': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'filter[method]': v.string(),
        }),
      ),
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

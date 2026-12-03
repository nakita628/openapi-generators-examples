import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        'page[limit]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
        'filter[transaction_id]': z.string().exactOptional(),
        'filter[src_ip]': z.string().exactOptional(),
        'filter[dst_ip]': z.string().exactOptional(),
        'filter[protocol]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'filter[method]': z.string().exactOptional(),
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

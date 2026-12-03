import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(CallListResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          to: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          'page[limit]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[transaction_id]': Schema.optionalKey(Schema.String),
          'filter[src_ip]': Schema.optionalKey(Schema.String),
          'filter[dst_ip]': Schema.optionalKey(Schema.String),
          'filter[protocol]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          'filter[method]': Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CallListResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SearchObjectSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageListResponseSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TransactionSessionRequestSchema)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(QosResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TransactionSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

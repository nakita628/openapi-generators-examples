import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(CallListResponseSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[limit]': Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'page[cursor]': Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          'filter[transaction_id]': Type.Optional(Type.String()),
          'filter[src_ip]': Type.Optional(Type.String()),
          'filter[dst_ip]': Type.Optional(Type.String()),
          'filter[protocol]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'filter[method]': Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CallListResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SearchObjectSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MessageListResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TransactionSessionRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(QosResponseSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TransactionSessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )

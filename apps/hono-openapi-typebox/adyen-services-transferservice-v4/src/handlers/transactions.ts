import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RestServiceErrorSchema,
  TransactionSchema,
  TransactionSearchResponseSchema,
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
      summary: 'Get all transactions',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns all the transactions related to a balance account, account holder, or balance platform.\n\nWhen making this request, you must include at least one of the following:\n- `balanceAccountId`\n- `accountHolderId`\n- `balancePlatform`.\n\nThis endpoint supports cursor-based pagination. The response returns the first page of results, and returns links to the next and previous pages when applicable. You can use the links to page through the results.\n\n',
      operationId: 'get-transactions',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionSearchResponseSchema)),
              examples: { success: { $ref: '#/components/examples/get-transactions-success-200' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          balancePlatform: Type.Optional(Type.String()),
          paymentInstrumentId: Type.Optional(Type.String()),
          accountHolderId: Type.Optional(Type.String()),
          balanceAccountId: Type.Optional(Type.String()),
          cursor: Type.Optional(Type.String()),
          createdSince: Type.String({ format: 'date-time' }),
          createdUntil: Type.String({ format: 'date-time' }),
          sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:id',
    describeRoute({
      tags: ['Transactions'],
      summary: 'Get a transaction',
      description:
        '>Versions 1 and 2 of the Transfers API are deprecated. If you are just starting your implementation, use the latest version.\n\nReturns a transaction.',
      operationId: 'get-transactions-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TransactionSchema)),
              examples: {
                success: { $ref: '#/components/examples/get-transactions-id-success-200' },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RestServiceErrorSchema)) },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, PendingTransactionSchema, PendingTransactionListSchema } from '../components'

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

export const pendingTransactionsHandler = new Hono()
  .get(
    '/pending_transactions',
    describeRoute({
      operationId: 'list_pending_transactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PendingTransactionListSchema)),
            },
          },
          description: 'Pending Transaction List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Pending Transactions',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          account_id: Type.Optional(
            Type.String({
              description:
                'Filter pending transactions to those belonging to the specified Account.',
            }),
          ),
          route_id: Type.Optional(
            Type.String({
              description: 'Filter pending transactions to those belonging to the specified Route.',
            }),
          ),
          source_id: Type.Optional(
            Type.String({
              description: 'Filter pending transactions to those caused by the specified source.',
            }),
          ),
          'status.in': Type.Optional(
            Type.Array(Type.Union([Type.Literal('pending'), Type.Literal('complete')]), {
              description:
                'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pending_transactions/:pending_transaction_id',
    describeRoute({
      operationId: 'retrieve_a_pending_transaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PendingTransactionSchema)) },
          },
          description: 'Pending Transaction',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Pending Transaction',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          pending_transaction_id: Type.String({
            description: 'The identifier of the Pending Transaction.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

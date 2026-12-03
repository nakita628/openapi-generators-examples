import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, PendingTransactionSchema, PendingTransactionListSchema } from '../components'

export const pendingTransactionsHandler = new Hono()
  .get(
    '/pending_transactions',
    describeRoute({
      operationId: 'list_pending_transactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PendingTransactionListSchema)),
            },
          },
          description: 'Pending Transaction List',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'List Pending Transactions',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
              .annotate({
                description:
                  'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
              }),
          ),
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter pending transactions to those belonging to the specified Account.',
            }),
          ),
          route_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter pending transactions to those belonging to the specified Route.',
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter pending transactions to those caused by the specified source.',
            }),
          ),
          'status.in': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['pending', 'complete']))),
            ).annotate({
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PendingTransactionSchema)),
            },
          },
          description: 'Pending Transaction',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Pending Transaction',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pending_transaction_id: Schema.String.annotate({
            description: 'The identifier of the Pending Transaction.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, TransactionSchema, TransactionListSchema } from '../components'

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
      operationId: 'list_transactions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionListSchema)) },
          },
          description: 'Transaction List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Transactions',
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
              description: 'Filter Transactions for those belonging to the specified Account.',
            }),
          ),
          'created_at.after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.on_or_after': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'created_at.on_or_before': Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
            }),
          ),
          'category.in': Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('account_transfer_intention'),
                Type.Literal('ach_check_conversion_return'),
                Type.Literal('ach_check_conversion'),
                Type.Literal('ach_transfer_intention'),
                Type.Literal('ach_transfer_rejection'),
                Type.Literal('ach_transfer_return'),
                Type.Literal('card_dispute_acceptance'),
                Type.Literal('card_refund'),
                Type.Literal('card_settlement'),
                Type.Literal('check_deposit_acceptance'),
                Type.Literal('check_deposit_return'),
                Type.Literal('check_transfer_intention'),
                Type.Literal('check_transfer_return'),
                Type.Literal('check_transfer_rejection'),
                Type.Literal('check_transfer_stop_payment_request'),
                Type.Literal('dispute_resolution'),
                Type.Literal('empyreal_cash_deposit'),
                Type.Literal('inbound_ach_transfer'),
                Type.Literal('inbound_ach_transfer_return_intention'),
                Type.Literal('inbound_check'),
                Type.Literal('inbound_international_ach_transfer'),
                Type.Literal('inbound_real_time_payments_transfer_confirmation'),
                Type.Literal('inbound_wire_drawdown_payment_reversal'),
                Type.Literal('inbound_wire_drawdown_payment'),
                Type.Literal('inbound_wire_reversal'),
                Type.Literal('inbound_wire_transfer'),
                Type.Literal('interest_payment'),
                Type.Literal('internal_general_ledger_transaction'),
                Type.Literal('internal_source'),
                Type.Literal('card_route_refund'),
                Type.Literal('card_route_settlement'),
                Type.Literal('real_time_payments_transfer_acknowledgement'),
                Type.Literal('sample_funds'),
                Type.Literal('wire_drawdown_payment_intention'),
                Type.Literal('wire_drawdown_payment_rejection'),
                Type.Literal('wire_transfer_intention'),
                Type.Literal('wire_transfer_rejection'),
                Type.Literal('other'),
              ]),
              {
                description:
                  'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
              },
            ),
          ),
          route_id: Type.Optional(
            Type.String({
              description: 'Filter Transactions for those belonging to the specified route.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id',
    describeRoute({
      operationId: 'retrieve_a_transaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Transaction',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          transaction_id: Type.String({
            description: 'The identifier of the Transaction to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, TransactionSchema, TransactionListSchema } from '../components'

export const transactionsHandler = new Hono()
  .get(
    '/transactions',
    describeRoute({
      operationId: 'list_transactions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionListSchema) } },
          description: 'Transaction List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List Transactions',
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'account_id?': type('string').describe(
          'Filter Transactions for those belonging to the specified Account.',
        ),
        'created_at.after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'created_at.on_or_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        ),
        'category.in?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type.enumerated(
                'account_transfer_intention',
                'ach_check_conversion_return',
                'ach_check_conversion',
                'ach_transfer_intention',
                'ach_transfer_rejection',
                'ach_transfer_return',
                'card_dispute_acceptance',
                'card_refund',
                'card_settlement',
                'check_deposit_acceptance',
                'check_deposit_return',
                'check_transfer_intention',
                'check_transfer_return',
                'check_transfer_rejection',
                'check_transfer_stop_payment_request',
                'dispute_resolution',
                'empyreal_cash_deposit',
                'inbound_ach_transfer',
                'inbound_ach_transfer_return_intention',
                'inbound_check',
                'inbound_international_ach_transfer',
                'inbound_real_time_payments_transfer_confirmation',
                'inbound_wire_drawdown_payment_reversal',
                'inbound_wire_drawdown_payment',
                'inbound_wire_reversal',
                'inbound_wire_transfer',
                'interest_payment',
                'internal_general_ledger_transaction',
                'internal_source',
                'card_route_refund',
                'card_route_settlement',
                'real_time_payments_transfer_acknowledgement',
                'sample_funds',
                'wire_drawdown_payment_intention',
                'wire_drawdown_payment_rejection',
                'wire_transfer_intention',
                'wire_transfer_rejection',
                'other',
              ),
            ).array(),
          )
          .describe(
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
          ),
        'route_id?': type('string').describe(
          'Filter Transactions for those belonging to the specified route.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactions/:transaction_id',
    describeRoute({
      operationId: 'retrieve_a_transaction',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransactionSchema) } },
          description: 'Transaction',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve a Transaction',
    }),
    validator(
      'param',
      type({
        transaction_id: type('string').describe('The identifier of the Transaction to retrieve.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

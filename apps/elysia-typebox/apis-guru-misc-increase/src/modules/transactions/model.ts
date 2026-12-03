import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  list_transactionsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    account_id: t.Optional(
      t.String({
        description: 'Filter Transactions for those belonging to the specified Account.',
      }),
    ),
    'created_at.after': t.Optional(
      t.Date({
        description:
          'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.before': t.Optional(
      t.Date({
        description:
          'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_after': t.Optional(
      t.Date({
        description:
          'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'created_at.on_or_before': t.Optional(
      t.Date({
        description:
          'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      }),
    ),
    'category.in': t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        },
      ),
    ),
    route_id: t.Optional(
      t.String({ description: 'Filter Transactions for those belonging to the specified route.' }),
    ),
  }),
  retrieve_a_transactionParams: t.Object({
    transaction_id: t.String({ description: 'The identifier of the Transaction to retrieve.' }),
  }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}

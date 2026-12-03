import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  getTransactionsQuery: t.Object({
    from: t.Optional(t.String()),
    to: t.Optional(t.String({ default: 'the date-time at which the request is made' })),
    account: t.Optional(t.String({ format: 'uuid' })),
    count: t.Optional(t.Integer({ maximum: 1000, default: 100 })),
    type: t.Optional(
      t.UnionEnum(
        [
          'atm',
          'card_payment',
          'card_refund',
          'card_chargeback',
          'card_credit',
          'charge',
          'charge_refund',
          'exchange',
          'transfer',
          'loan',
          'fee',
          'refund',
          'topup',
          'topup_return',
          'tax',
          'tax_refund',
          'rev_payment',
        ],
        { description: 'Indicates the transaction type.', default: undefined },
      ),
    ),
    request_id: t.Optional(t.String({ example: 'invoice00912345' })),
    state: t.Optional(
      t.Array(
        t.UnionEnum(['created', 'pending', 'completed', 'declined', 'failed', 'reverted'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getTransactionsHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
} as const

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}

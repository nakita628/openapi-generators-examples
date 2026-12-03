import { t, type UnwrapSchema } from 'elysia'

export const ExpensesModel = {
  getExpensesQuery: t.Object({
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    state: t.Optional(
      t.UnionEnum(
        [
          'missing_info',
          'awaiting_review',
          'reverted',
          'pending_reimbursement',
          'refund_requested',
          'refunded',
          'approved',
          'rejected',
        ],
        { default: undefined },
      ),
    ),
    transaction_type: t.Optional(
      t.UnionEnum(
        [
          'atm',
          'card_payment',
          'fee',
          'transfer',
          'external',
          'mileage_reimbursement',
          'rev_payment',
        ],
        { default: undefined },
      ),
    ),
  }),
  getExpensesHeaders: t.Object({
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
  getExpenseParams: t.Object({ expense_id: t.String({ format: 'uuid' }) }),
  getExpenseHeaders: t.Object({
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
  getExpenseReceiptParams: t.Object({
    expense_id: t.String({ format: 'uuid' }),
    receipt_id: t.String({ format: 'uuid' }),
  }),
  getExpenseReceiptHeaders: t.Object({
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

export type ExpensesModel = {
  [k in keyof typeof ExpensesModel]: UnwrapSchema<(typeof ExpensesModel)[k]>
}

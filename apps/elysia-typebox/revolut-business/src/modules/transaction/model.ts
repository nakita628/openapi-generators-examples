import { t, type UnwrapSchema } from 'elysia'

export const TransactionModel = {
  getTransactionParams: t.Object({ id: t.String() }),
  getTransactionQuery: t.Object({ id_type: t.Optional(t.Literal('request_id')) }),
  getTransactionHeaders: t.Object({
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

export type TransactionModel = {
  [k in keyof typeof TransactionModel]: UnwrapSchema<(typeof TransactionModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const OrderFinancialStatusListJsonModel = {
  OrderFinancialStatusListResponse200: t.Object({
    result: t.Optional(
      t.Object({
        order_financial_statuses: t.Optional(
          t.Array(t.Object({ id: t.Optional(t.String()), name: t.Optional(t.String()) })),
        ),
      }),
    ),
    return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    return_message: t.Optional(t.String()),
  }),
} as const

export type OrderFinancialStatusListJsonModel = {
  [k in keyof typeof OrderFinancialStatusListJsonModel]: UnwrapSchema<
    (typeof OrderFinancialStatusListJsonModel)[k]
  >
}

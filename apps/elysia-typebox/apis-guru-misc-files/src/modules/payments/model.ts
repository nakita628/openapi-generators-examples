import { t, type UnwrapSchema } from 'elysia'
import { AccountLineItemEntitySchema } from '../../components/schemas'

export const PaymentsModel = {
  GetPaymentsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetPaymentsResponse200: t.Array(AccountLineItemEntitySchema),
  GetPaymentsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}

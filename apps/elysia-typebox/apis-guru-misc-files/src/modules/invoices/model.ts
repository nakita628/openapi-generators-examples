import { t, type UnwrapSchema } from 'elysia'
import { AccountLineItemEntitySchema } from '../../components/schemas'

export const InvoicesModel = {
  GetInvoicesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetInvoicesResponse200: t.Array(AccountLineItemEntitySchema),
  GetInvoicesIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type InvoicesModel = {
  [k in keyof typeof InvoicesModel]: UnwrapSchema<(typeof InvoicesModel)[k]>
}

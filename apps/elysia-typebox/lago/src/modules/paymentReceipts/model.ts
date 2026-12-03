import { t, type UnwrapSchema } from 'elysia'

export const PaymentReceiptsModel = {
  findAllPaymentReceiptsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    invoice_id: t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
  }),
  findPaymentReceiptParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' }),
  }),
} as const

export type PaymentReceiptsModel = {
  [k in keyof typeof PaymentReceiptsModel]: UnwrapSchema<(typeof PaymentReceiptsModel)[k]>
}

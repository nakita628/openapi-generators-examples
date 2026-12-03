import { t, type UnwrapSchema } from 'elysia'

export const PaymentsModel = {
  findAllPaymentsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    invoice_id: t.Optional(
      t.String({ format: 'uuid', example: '1a901a90-1a90-1a90-1a90-1a901a901a90' }),
    ),
  }),
  findPaymentParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: 'f4a842d6-4bde-11ec-81d3-0242ac130003' }),
  }),
} as const

export type PaymentsModel = {
  [k in keyof typeof PaymentsModel]: UnwrapSchema<(typeof PaymentsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const PaymentRequestsModel = {
  findAllPaymentRequestsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
    currency: t.Optional(t.String({ example: 'EUR' })),
    external_customer_id: t.Optional(t.String({ example: '5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba' })),
    payment_status: t.Optional(
      t.UnionEnum(['pending', 'failed', 'succeeded'], { example: 'pending', default: undefined }),
    ),
    'billing_entity_codes[]': t.Optional(
      t.Array(t.String(), { example: ['billing_entity_code_1', 'billing_entity_code_2'] }),
    ),
  }),
  findPaymentRequestParams: t.Object({
    lago_id: t.String({ format: 'uuid', example: 'f4a842d6-4bde-11ec-81d3-0242ac130003' }),
  }),
} as const

export type PaymentRequestsModel = {
  [k in keyof typeof PaymentRequestsModel]: UnwrapSchema<(typeof PaymentRequestsModel)[k]>
}

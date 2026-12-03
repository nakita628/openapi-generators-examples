import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  customerPaymentTokensGetQuery: t.Object({
    customer_id: t.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 5, default: 5 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 10, default: 1 })),
    total_required: t.Optional(t.Boolean({ default: false })),
  }),
  paymentTokensCreateHeaders: t.Object({
    'paypal-request-id': t.Optional(t.String({ pattern: '^.*$', minLength: 1, maxLength: 10000 })),
  }),
  paymentTokensGetParams: t.Object({
    id: t.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
  }),
  paymentTokensDeleteParams: t.Object({
    id: t.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
  }),
  setupTokensCreateHeaders: t.Object({
    'paypal-request-id': t.Optional(t.String({ pattern: '^.*$', minLength: 1, maxLength: 10000 })),
  }),
  setupTokensGetParams: t.Object({
    id: t.String({ pattern: '^[0-9a-zA-Z_-]+$', minLength: 7, maxLength: 36 }),
  }),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }

import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  payoutsPostHeaders: t.Object({
    'paypal-request-id': t.Optional(t.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })),
  }),
  payoutsGetParams: t.Object({ id: t.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 }) }),
  payoutsGetQuery: t.Object({
    fields: t.Optional(t.String({ pattern: '^.*$', minLength: 1, maxLength: 1000 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 1000, default: 1 })),
    page_size: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    total_required: t.Optional(t.Boolean({ default: false })),
  }),
  payoutsItemGetParams: t.Object({
    payout_item_id: t.String({ pattern: '^.*$', minLength: 1, maxLength: 32 }),
  }),
  payoutsItemCancelParams: t.Object({
    payout_item_id: t.String({ pattern: '^.*$', minLength: 1, maxLength: 32 }),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  listQuery: t.Object({
    periodStart: t.Optional(t.String()),
    periodEnd: t.Optional(t.String()),
    domain: t.Optional(t.String()),
    productGroupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    paymentProfileId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    parentOrderId: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 25 })),
    sort: t.Optional(
      t.UnionEnum(
        ['createdAt', '-createdAt', 'orderId', '-orderId', 'pricing.total', '-pricing.total'],
        { default: '-createdAt' },
      ),
    ),
  }),
  listHeaders: t.Object({
    'x-shopper-id': t.Optional(t.String()),
    'x-market-id': t.Optional(t.String({ default: 'en-US' })),
  }),
  getParams: t.Object({ orderId: t.String() }),
  getHeaders: t.Object({
    'x-shopper-id': t.Optional(t.String()),
    'x-market-id': t.Optional(t.String({ default: 'en-US' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

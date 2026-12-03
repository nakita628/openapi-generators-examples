import { t, type UnwrapSchema } from 'elysia'

export const CommerceModel = {
  getCommercePaymentLinks202609PaymentLinksQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    createdAfter: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    createdAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    createdBefore: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        default: 20,
      }),
    ),
    sort: t.Optional(t.String({ example: null })),
    updatedAfter: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
    updatedAt: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null })),
    updatedBefore: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
  }),
  getCommercePaymentLinks202609PaymentLinksPaymentLinkIdParams: t.Object({
    paymentLinkId: t.String({ example: null }),
  }),
  getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  deleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdParams: t.Object({
    paymentLinkId: t.String({ example: null }),
  }),
  patchCommercePaymentLinks202609PaymentLinksPaymentLinkIdCommercePaymentLinks202609BetaPaymentLinksPaymentLinkIdParams:
    t.Object({ paymentLinkId: t.String({ example: null }) }),
} as const

export type CommerceModel = {
  [k in keyof typeof CommerceModel]: UnwrapSchema<(typeof CommerceModel)[k]>
}

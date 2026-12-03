import { t, type UnwrapSchema } from 'elysia'

export const ActionPurchasereservednodeofferingModel = {
  GET_PurchaseReservedNodeOfferingQuery: t.Object({
    ReservedNodeOfferingId: t.String({ maxLength: 2147483647 }),
    NodeCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('PurchaseReservedNodeOffering'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_PurchaseReservedNodeOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PurchaseReservedNodeOfferingQuery: t.Object({
    Action: t.Literal('PurchaseReservedNodeOffering'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_PurchaseReservedNodeOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPurchasereservednodeofferingModel = {
  [k in keyof typeof ActionPurchasereservednodeofferingModel]: UnwrapSchema<
    (typeof ActionPurchasereservednodeofferingModel)[k]
  >
}

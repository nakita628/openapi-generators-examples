import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionPurchasereservedcachenodesofferingModel = {
  GET_PurchaseReservedCacheNodesOfferingQuery: t.Object({
    ReservedCacheNodesOfferingId: t.String(),
    ReservedCacheNodeId: t.Optional(t.String()),
    CacheNodeCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Tags: t.Optional(t.Array(t.Intersect([TagSchema, t.Unknown()]))),
    Action: t.Literal('PurchaseReservedCacheNodesOffering'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_PurchaseReservedCacheNodesOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PurchaseReservedCacheNodesOfferingQuery: t.Object({
    Action: t.Literal('PurchaseReservedCacheNodesOffering'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_PurchaseReservedCacheNodesOfferingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPurchasereservedcachenodesofferingModel = {
  [k in keyof typeof ActionPurchasereservedcachenodesofferingModel]: UnwrapSchema<
    (typeof ActionPurchasereservedcachenodesofferingModel)[k]
  >
}

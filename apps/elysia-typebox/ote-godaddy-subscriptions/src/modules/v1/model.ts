import { t, type UnwrapSchema } from 'elysia'
import { ProductGroupSchema } from '../../components/schemas'

export const V1Model = {
  listQuery: t.Object({
    productGroupKeys: t.Optional(t.Array(t.String())),
    includes: t.Optional(t.UnionEnum(['addons', 'relations'], { default: undefined })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 2000, default: 25 })),
    sort: t.Optional(t.UnionEnum(['expiresAt', '-expiresAt'], { default: '-expiresAt' })),
  }),
  listHeaders: t.Object({
    'x-shopper-id': t.Optional(t.String()),
    'x-market-id': t.Optional(t.String({ default: 'en-US' })),
  }),
  productGroupsHeaders: t.Object({
    'x-shopper-id': t.Optional(t.String()),
    'x-market-id': t.Optional(t.String({ default: 'en-US' })),
  }),
  productGroupsResponse200: t.Array(ProductGroupSchema),
  getParams: t.Object({ subscriptionId: t.String() }),
  getHeaders: t.Object({
    'x-shopper-id': t.Optional(t.String()),
    'x-market-id': t.Optional(t.String({ default: 'en-US' })),
  }),
  cancelParams: t.Object({ subscriptionId: t.String() }),
  cancelHeaders: t.Object({ 'x-shopper-id': t.Optional(t.String()) }),
  updateParams: t.Object({ subscriptionId: t.String() }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }

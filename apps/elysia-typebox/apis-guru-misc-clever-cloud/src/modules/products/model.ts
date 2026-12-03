import { t, type UnwrapSchema } from 'elysia'
import { InstanceSchema, ProviderSchema, ZoneSchema } from '../../components/schemas'

export const ProductsModel = {
  getProductsAddonProvidersResponse200: t.Array(ProviderSchema),
  getProductsAddonProvidersProviderIdParams: t.Object({ provider_id: t.String() }),
  getProductsAddonprovidersByProvider_idVersionsParams: t.Object({ provider_id: t.String() }),
  getProductsInstancesQuery: t.Object({ for: t.Optional(t.String()) }),
  getProductsInstancesResponse200: t.Array(InstanceSchema),
  getProductsPackagesQuery: t.Object({
    coupon: t.Optional(t.String()),
    orgaId: t.Optional(t.String()),
    currency: t.Optional(t.String()),
  }),
  getProductsZonesResponse200: t.Array(ZoneSchema),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}

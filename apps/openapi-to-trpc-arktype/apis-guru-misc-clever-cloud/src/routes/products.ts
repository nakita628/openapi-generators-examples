import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsAddonproviders: t.procedure.output(type(ProviderSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsAddonprovidersProviderId: t.procedure
    .input(type({ provider_id: 'string' }))
    .output(ProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsAddonprovidersProviderIdVersions: t.procedure
    .input(type({ provider_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsCountries: t.procedure.output(CountrySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsCountrycodes: t.procedure.output(CountrySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsInstances: t.procedure
    .input(type({ 'for?': 'string' }))
    .output(type(InstanceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsInstancesTypeVersion: t.procedure
    .input(type({ type: 'string', version: 'string', 'for?': 'string', 'app?': 'string' }))
    .output(InstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsMfaKinds: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsPackages: t.procedure
    .input(type({ 'coupon?': 'string', 'orgaId?': 'string', 'currency?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsPrices: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsZones: t.procedure.output(type(ZoneSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

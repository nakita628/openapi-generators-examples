import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CountrySchema, InstanceSchema, ProviderSchema, ZoneSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProductsAddonproviders: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsAddonprovidersProviderId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProviderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsAddonprovidersProviderIdVersions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsCountries: t.procedure.output(Schema.toStandardSchemaV1(CountrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsCountrycodes: t.procedure
    .output(Schema.toStandardSchemaV1(CountrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsInstances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ for: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(InstanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsInstancesTypeVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          version: Schema.String,
          for: Schema.optionalKey(Schema.String),
          app: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsMfaKinds: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsPackages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coupon: Schema.optionalKey(Schema.String),
          orgaId: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsPrices: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProductsZones: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

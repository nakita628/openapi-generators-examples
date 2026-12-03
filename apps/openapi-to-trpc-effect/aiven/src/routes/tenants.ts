import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tenantsRouter = t.router({
  getTenantsTenantPrivatelinkAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublicPrivatelinkAvailabilityListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantStaticIpAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublicStaticIPAvailabilityListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantOsAvailablePlugins: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String })))
    .output(Schema.toStandardSchemaV1(OsAvailablePluginsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantPgAvailableExtensions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String })))
    .output(Schema.toStandardSchemaV1(PgAvailableExtensionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

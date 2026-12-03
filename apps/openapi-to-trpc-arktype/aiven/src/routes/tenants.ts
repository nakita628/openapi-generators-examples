import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tenantsRouter = t.router({
  getTenantsTenantPrivatelinkAvailability: t.procedure
    .input(type({ tenant: 'string' }))
    .output(PublicPrivatelinkAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantStaticIpAvailability: t.procedure
    .input(type({ tenant: 'string' }))
    .output(PublicStaticIPAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantOsAvailablePlugins: t.procedure
    .input(type({ tenant: 'string' }))
    .output(OsAvailablePluginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantPgAvailableExtensions: t.procedure
    .input(type({ tenant: 'string' }))
    .output(PgAvailableExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

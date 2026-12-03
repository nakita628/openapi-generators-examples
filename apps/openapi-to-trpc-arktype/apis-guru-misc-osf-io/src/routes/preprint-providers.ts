import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const preprintProvidersRouter = t.router({
  getPreprintProviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPreprintProvidersPreprintProviderId: t.procedure
    .input(type({ preprint_provider_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdLicenses: t.procedure
    .input(type({ preprint_provider_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdPreprints: t.procedure
    .input(type({ preprint_provider_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreprintProvidersPreprintProviderIdTaxonomies: t.procedure
    .input(type({ preprint_provider_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

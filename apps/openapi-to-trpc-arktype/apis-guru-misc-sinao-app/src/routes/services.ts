import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const servicesRouter = t.router({
  postServicesCollector: t.procedure
    .input(type({ app_identifiant: 'string', collector_key: 'string', invoice: 'File' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesViesSiren: t.procedure.input(type({ siren: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsDomainCheck: t.procedure
    .input(type({ domain: 'string' }))
    .output(type({ 'isAvailable?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainRank: t.procedure
    .input(type({ domain: 'string' }))
    .output(type({ 'rank?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainWhois: t.procedure
    .input(type({ domain: 'string', 'format?': "'raw' | 'formatted' | 'json'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

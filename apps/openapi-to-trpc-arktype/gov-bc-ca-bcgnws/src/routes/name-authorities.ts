import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const nameAuthoritiesRouter = t.router({
  getNameAuthorities: t.procedure.input(type({ outputFormat: "'json' | 'xml'" })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

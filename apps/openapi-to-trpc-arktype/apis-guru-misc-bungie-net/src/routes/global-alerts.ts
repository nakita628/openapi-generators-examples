import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const GlobalAlertsRouter = t.router({
  getGlobalAlerts: t.procedure.input(type({ 'includestreaming?': 'boolean' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

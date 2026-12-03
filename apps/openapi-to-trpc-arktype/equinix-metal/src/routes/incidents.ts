import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
    .input(type({ 'include?': 'string[]', 'exclude?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

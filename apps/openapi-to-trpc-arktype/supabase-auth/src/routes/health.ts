import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(type({ 'version?': 'string', 'name?': 'string', 'description?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

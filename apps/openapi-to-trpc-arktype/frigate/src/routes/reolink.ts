import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reolinkRouter = t.router({
  getReolinkDetect: t.procedure
    .input(type({ 'host?': 'string', 'username?': 'string', 'password?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

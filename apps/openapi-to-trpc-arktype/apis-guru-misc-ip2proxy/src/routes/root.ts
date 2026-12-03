import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(type({ 'package?': 'string', ip: 'string', 'format?': "'json' | 'xml'", key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

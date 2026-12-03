import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const heartbeatRouter = t.router({
  getHeartbeat: t.procedure.output(type({ '[string]': 'unknown' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

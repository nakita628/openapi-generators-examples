import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const healthzRouter = t.router({
  getHealthz: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

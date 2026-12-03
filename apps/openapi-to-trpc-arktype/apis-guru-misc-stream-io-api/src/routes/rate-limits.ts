import { initTRPC, TRPCError } from '@trpc/server'
import { GetRateLimitsResponseSchema } from '../components'

const t = initTRPC.create()

export const rateLimitsRouter = t.router({
  getRateLimits: t.procedure.output(GetRateLimitsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

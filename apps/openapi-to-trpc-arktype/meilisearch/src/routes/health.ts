import { initTRPC, TRPCError } from '@trpc/server'
import { HealthResponseSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(HealthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DetailedHealthResponseSchema, HealthStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthStatus: t.procedure
    .input(type({ 'force?': 'boolean' }))
    .output(HealthStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthDetailed: t.procedure.output(DetailedHealthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

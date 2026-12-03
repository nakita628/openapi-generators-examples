import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { HealthCheckListingSchema } from '../components'

const t = initTRPC.create()

export const healthCheckRouter = t.router({
  getHealthCheck: t.procedure.output(type(HealthCheckListingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

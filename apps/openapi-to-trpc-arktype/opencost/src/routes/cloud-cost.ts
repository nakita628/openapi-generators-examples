import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CloudCostResponseSchema } from '../components'

const t = initTRPC.create()

export const cloudCostRouter = t.router({
  getCloudCost: t.procedure
    .input(type({ window: 'string' }))
    .output(CloudCostResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpotMarketRequestSchema } from '../components'

const t = initTRPC.create()

export const spotMarketRequestsRouter = t.router({
  getSpotMarketRequestsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(SpotMarketRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpotMarketRequestsId: t.procedure
    .input(type({ id: 'string.uuid', 'force_termination?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

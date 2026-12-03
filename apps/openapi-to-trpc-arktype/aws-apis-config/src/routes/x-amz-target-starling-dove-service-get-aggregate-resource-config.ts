import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAggregateResourceConfigRequestSchema,
  GetAggregateResourceConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetAggregateResourceConfigRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetAggregateResourceConfig: t.procedure
    .input(GetAggregateResourceConfigRequestSchema)
    .output(GetAggregateResourceConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

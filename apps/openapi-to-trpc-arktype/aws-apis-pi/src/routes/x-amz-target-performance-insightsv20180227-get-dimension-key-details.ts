import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDimensionKeyDetailsRequestSchema,
  GetDimensionKeyDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetailsRouter = t.router({
  postXAmzTargetPerformanceInsightsv20180227GetDimensionKeyDetails: t.procedure
    .input(GetDimensionKeyDetailsRequestSchema)
    .output(GetDimensionKeyDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

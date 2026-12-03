import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetQueryRuntimeStatisticsInputSchema,
  GetQueryRuntimeStatisticsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetQueryRuntimeStatisticsRouter = t.router({
  postXAmzTargetAmazonAthenaGetQueryRuntimeStatistics: t.procedure
    .input(GetQueryRuntimeStatisticsInputSchema)
    .output(GetQueryRuntimeStatisticsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

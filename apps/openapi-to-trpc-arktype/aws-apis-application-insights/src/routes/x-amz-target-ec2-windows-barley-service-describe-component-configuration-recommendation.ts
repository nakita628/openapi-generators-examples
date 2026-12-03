import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeComponentConfigurationRecommendationRequestSchema,
  DescribeComponentConfigurationRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendationRouter =
  t.router({
    postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation: t.procedure
      .input(DescribeComponentConfigurationRecommendationRequestSchema)
      .output(DescribeComponentConfigurationRecommendationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFeatureGroupRequestSchema,
  DescribeFeatureGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeFeatureGroupRouter = t.router({
  postXAmzTargetSageMakerDescribeFeatureGroup: t.procedure
    .input(DescribeFeatureGroupRequestSchema)
    .output(DescribeFeatureGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

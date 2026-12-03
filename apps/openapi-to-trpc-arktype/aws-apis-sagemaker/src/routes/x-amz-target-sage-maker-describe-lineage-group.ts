import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeLineageGroupRequestSchema,
  DescribeLineageGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeLineageGroupRouter = t.router({
  postXAmzTargetSageMakerDescribeLineageGroup: t.procedure
    .input(DescribeLineageGroupRequestSchema)
    .output(DescribeLineageGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

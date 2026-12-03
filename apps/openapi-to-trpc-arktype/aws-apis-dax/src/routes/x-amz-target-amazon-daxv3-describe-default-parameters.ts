import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDefaultParametersRequestSchema,
  DescribeDefaultParametersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeDefaultParametersRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeDefaultParameters: t.procedure
    .input(DescribeDefaultParametersRequestSchema)
    .output(DescribeDefaultParametersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

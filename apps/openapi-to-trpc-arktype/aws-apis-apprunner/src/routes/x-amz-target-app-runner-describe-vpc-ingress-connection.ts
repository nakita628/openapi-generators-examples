import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeVpcIngressConnectionRequestSchema,
  DescribeVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerDescribeVpcIngressConnection: t.procedure
    .input(DescribeVpcIngressConnectionRequestSchema)
    .output(DescribeVpcIngressConnectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

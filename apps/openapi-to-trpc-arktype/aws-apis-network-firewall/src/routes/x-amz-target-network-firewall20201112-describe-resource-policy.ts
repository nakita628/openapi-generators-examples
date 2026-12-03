import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeResourcePolicyRequestSchema,
  DescribeResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeResourcePolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeResourcePolicy: t.procedure
    .input(DescribeResourcePolicyRequestSchema)
    .output(DescribeResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeGameServerGroupInputSchema,
  DescribeGameServerGroupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameServerGroupRouter = t.router({
  postXAmzTargetGameLiftDescribeGameServerGroup: t.procedure
    .input(DescribeGameServerGroupInputSchema)
    .output(DescribeGameServerGroupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

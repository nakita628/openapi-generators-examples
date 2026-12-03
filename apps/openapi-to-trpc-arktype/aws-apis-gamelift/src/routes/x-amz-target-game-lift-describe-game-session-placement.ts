import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeGameSessionPlacementInputSchema,
  DescribeGameSessionPlacementOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameSessionPlacementRouter = t.router({
  postXAmzTargetGameLiftDescribeGameSessionPlacement: t.procedure
    .input(DescribeGameSessionPlacementInputSchema)
    .output(DescribeGameSessionPlacementOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

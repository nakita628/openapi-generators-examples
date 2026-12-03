import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSubscribedWorkteamRequestSchema,
  DescribeSubscribedWorkteamResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeSubscribedWorkteamRouter = t.router({
  postXAmzTargetSageMakerDescribeSubscribedWorkteam: t.procedure
    .input(DescribeSubscribedWorkteamRequestSchema)
    .output(DescribeSubscribedWorkteamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

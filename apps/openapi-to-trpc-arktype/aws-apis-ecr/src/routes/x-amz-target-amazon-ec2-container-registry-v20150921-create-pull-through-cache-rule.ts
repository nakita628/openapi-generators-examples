import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreatePullThroughCacheRuleRequestSchema,
  CreatePullThroughCacheRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRuleRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRule: t.procedure
      .input(CreatePullThroughCacheRuleRequestSchema)
      .output(CreatePullThroughCacheRuleResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartLifecyclePolicyPreviewRequestSchema,
  StartLifecyclePolicyPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreviewRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreview: t.procedure
      .input(StartLifecyclePolicyPreviewRequestSchema)
      .output(StartLifecyclePolicyPreviewResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })

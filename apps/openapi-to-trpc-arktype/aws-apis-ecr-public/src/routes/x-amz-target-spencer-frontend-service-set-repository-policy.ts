import { initTRPC, TRPCError } from '@trpc/server'
import { SetRepositoryPolicyRequestSchema, SetRepositoryPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSpencerFrontendServiceSetRepositoryPolicyRouter = t.router({
  postXAmzTargetSpencerFrontendServiceSetRepositoryPolicy: t.procedure
    .input(SetRepositoryPolicyRequestSchema)
    .output(SetRepositoryPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

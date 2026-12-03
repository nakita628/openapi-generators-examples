import { initTRPC, TRPCError } from '@trpc/server'
import { PutResourcePolicyRequestSchema, PutResourcePolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127PutResourcePolicyRouter = t.router({
  postXAmzTargetComprehend20171127PutResourcePolicy: t.procedure
    .input(PutResourcePolicyRequestSchema)
    .output(PutResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

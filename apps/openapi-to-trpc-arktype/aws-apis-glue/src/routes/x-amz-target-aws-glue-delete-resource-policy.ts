import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteResourcePolicyRouter = t.router({
  postXAmzTargetAWSGlueDeleteResourcePolicy: t.procedure
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

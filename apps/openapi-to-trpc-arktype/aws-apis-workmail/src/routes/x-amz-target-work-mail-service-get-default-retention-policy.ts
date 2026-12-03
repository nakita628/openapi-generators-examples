import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDefaultRetentionPolicyRequestSchema,
  GetDefaultRetentionPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetDefaultRetentionPolicyRouter = t.router({
  postXAmzTargetWorkMailServiceGetDefaultRetentionPolicy: t.procedure
    .input(GetDefaultRetentionPolicyRequestSchema)
    .output(GetDefaultRetentionPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

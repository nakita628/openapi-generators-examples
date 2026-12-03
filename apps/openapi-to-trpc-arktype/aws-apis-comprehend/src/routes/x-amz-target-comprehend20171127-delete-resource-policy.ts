import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteResourcePolicyRouter = t.router({
  postXAmzTargetComprehend20171127DeleteResourcePolicy: t.procedure
    .input(DeleteResourcePolicyRequestSchema)
    .output(DeleteResourcePolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { PutKeyPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServicePutKeyPolicyRouter = t.router({
  postXAmzTargetTrentServicePutKeyPolicy: t.procedure
    .input(PutKeyPolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

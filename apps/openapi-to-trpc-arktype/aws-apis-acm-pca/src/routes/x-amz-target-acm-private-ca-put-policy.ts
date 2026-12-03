import { initTRPC, TRPCError } from '@trpc/server'
import { PutPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetACMPrivateCAPutPolicyRouter = t.router({
  postXAmzTargetACMPrivateCAPutPolicy: t.procedure.input(PutPolicyRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

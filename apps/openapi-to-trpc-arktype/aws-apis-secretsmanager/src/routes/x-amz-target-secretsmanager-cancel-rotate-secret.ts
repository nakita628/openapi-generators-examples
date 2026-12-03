import { initTRPC, TRPCError } from '@trpc/server'
import { CancelRotateSecretRequestSchema, CancelRotateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerCancelRotateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerCancelRotateSecret: t.procedure
    .input(CancelRotateSecretRequestSchema)
    .output(CancelRotateSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

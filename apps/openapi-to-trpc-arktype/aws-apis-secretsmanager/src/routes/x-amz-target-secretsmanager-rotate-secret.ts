import { initTRPC, TRPCError } from '@trpc/server'
import { RotateSecretRequestSchema, RotateSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerRotateSecretRouter = t.router({
  postXAmzTargetSecretsmanagerRotateSecret: t.procedure
    .input(RotateSecretRequestSchema)
    .output(RotateSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import { RestoreSecretRequestSchema, RestoreSecretResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerRestoreSecretRouter = t.router({
  postXAmzTargetSecretsmanagerRestoreSecret: t.procedure
    .input(RestoreSecretRequestSchema)
    .output(RestoreSecretResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

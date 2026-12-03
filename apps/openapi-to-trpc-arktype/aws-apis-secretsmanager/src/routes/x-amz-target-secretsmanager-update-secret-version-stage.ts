import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSecretVersionStageRequestSchema,
  UpdateSecretVersionStageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerUpdateSecretVersionStageRouter = t.router({
  postXAmzTargetSecretsmanagerUpdateSecretVersionStage: t.procedure
    .input(UpdateSecretVersionStageRequestSchema)
    .output(UpdateSecretVersionStageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

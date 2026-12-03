import { initTRPC, TRPCError } from '@trpc/server'
import { GetRandomPasswordRequestSchema, GetRandomPasswordResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerGetRandomPasswordRouter = t.router({
  postXAmzTargetSecretsmanagerGetRandomPassword: t.procedure
    .input(GetRandomPasswordRequestSchema)
    .output(GetRandomPasswordResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

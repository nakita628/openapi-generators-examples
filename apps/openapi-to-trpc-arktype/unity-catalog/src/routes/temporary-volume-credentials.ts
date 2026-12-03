import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateTemporaryVolumeCredentialSchema, TemporaryCredentialsSchema } from '../components'

const t = initTRPC.create()

export const temporaryVolumeCredentialsRouter = t.router({
  postTemporaryVolumeCredentials: t.procedure
    .input(GenerateTemporaryVolumeCredentialSchema)
    .output(TemporaryCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

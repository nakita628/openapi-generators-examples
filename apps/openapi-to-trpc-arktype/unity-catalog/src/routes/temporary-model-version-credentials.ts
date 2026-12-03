import { initTRPC, TRPCError } from '@trpc/server'
import {
  GenerateTemporaryModelVersionCredentialSchema,
  TemporaryCredentialsSchema,
} from '../components'

const t = initTRPC.create()

export const temporaryModelVersionCredentialsRouter = t.router({
  postTemporaryModelVersionCredentials: t.procedure
    .input(GenerateTemporaryModelVersionCredentialSchema)
    .output(TemporaryCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

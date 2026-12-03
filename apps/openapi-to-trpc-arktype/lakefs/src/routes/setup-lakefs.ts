import { initTRPC, TRPCError } from '@trpc/server'
import { CredentialsWithSecretSchema, SetupSchema, SetupStateSchema } from '../components'

const t = initTRPC.create()

export const setupLakefsRouter = t.router({
  getSetupLakefs: t.procedure.output(SetupStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSetupLakefs: t.procedure
    .input(SetupSchema)
    .output(CredentialsWithSecretSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

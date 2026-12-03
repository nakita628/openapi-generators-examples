import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetEbsEncryptionByDefaultRouter = t.router({
  getActionGetEbsEncryptionByDefault: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'GetEbsEncryptionByDefault'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetEbsEncryptionByDefault: t.procedure
    .input(type({ Action: "'GetEbsEncryptionByDefault'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

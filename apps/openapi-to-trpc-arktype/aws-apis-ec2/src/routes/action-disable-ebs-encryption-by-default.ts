import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisableEbsEncryptionByDefaultRouter = t.router({
  getActionDisableEbsEncryptionByDefault: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'DisableEbsEncryptionByDefault'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableEbsEncryptionByDefault: t.procedure
    .input(type({ Action: "'DisableEbsEncryptionByDefault'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

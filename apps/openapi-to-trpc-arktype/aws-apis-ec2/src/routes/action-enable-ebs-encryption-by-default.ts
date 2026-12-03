import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionEnableEbsEncryptionByDefaultRouter = t.router({
  getActionEnableEbsEncryptionByDefault: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        Action: "'EnableEbsEncryptionByDefault'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableEbsEncryptionByDefault: t.procedure
    .input(type({ Action: "'EnableEbsEncryptionByDefault'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

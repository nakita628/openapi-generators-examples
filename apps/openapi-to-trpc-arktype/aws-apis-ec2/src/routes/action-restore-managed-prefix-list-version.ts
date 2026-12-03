import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRestoreManagedPrefixListVersionRouter = t.router({
  getActionRestoreManagedPrefixListVersion: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PrefixListId: 'string',
        PreviousVersion: 'number.integer',
        CurrentVersion: 'number.integer',
        Action: "'RestoreManagedPrefixListVersion'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreManagedPrefixListVersion: t.procedure
    .input(type({ Action: "'RestoreManagedPrefixListVersion'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

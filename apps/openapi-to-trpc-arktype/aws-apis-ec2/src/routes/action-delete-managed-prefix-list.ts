import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteManagedPrefixListRouter = t.router({
  getActionDeleteManagedPrefixList: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PrefixListId: 'string',
        Action: "'DeleteManagedPrefixList'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteManagedPrefixList: t.procedure
    .input(type({ Action: "'DeleteManagedPrefixList'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

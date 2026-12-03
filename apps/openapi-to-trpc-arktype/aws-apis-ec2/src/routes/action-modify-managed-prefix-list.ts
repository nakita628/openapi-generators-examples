import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddPrefixListEntrySchema, RemovePrefixListEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionModifyManagedPrefixListRouter = t.router({
  getActionModifyManagedPrefixList: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PrefixListId: 'string',
        'CurrentVersion?': 'number.integer',
        'PrefixListName?': 'string',
        'AddEntry?': type(type(AddPrefixListEntrySchema).array()).and(
          type('0 <= unknown[] <= 100'),
        ),
        'RemoveEntry?': type(type(RemovePrefixListEntrySchema).array()).and(
          type('0 <= unknown[] <= 100'),
        ),
        'MaxEntries?': 'number.integer',
        Action: "'ModifyManagedPrefixList'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyManagedPrefixList: t.procedure
    .input(type({ Action: "'ModifyManagedPrefixList'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

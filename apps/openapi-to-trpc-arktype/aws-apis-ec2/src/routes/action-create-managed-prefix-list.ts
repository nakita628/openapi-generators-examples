import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AddPrefixListEntrySchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateManagedPrefixListRouter = t.router({
  getActionCreateManagedPrefixList: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        PrefixListName: 'string',
        'Entry?': type(type(AddPrefixListEntrySchema).array()).and(type('0 <= unknown[] <= 100')),
        MaxEntries: 'number.integer',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        AddressFamily: 'string',
        'ClientToken?': 'string',
        Action: "'CreateManagedPrefixList'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateManagedPrefixList: t.procedure
    .input(type({ Action: "'CreateManagedPrefixList'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

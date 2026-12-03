import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollaborationAllowlistEntriesSchema,
  CollaborationAllowlistEntrySchema,
} from '../components'

const t = initTRPC.create()

export const collaborationWhitelistEntriesRouter = t.router({
  getCollaborationWhitelistEntries: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(CollaborationAllowlistEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollaborationWhitelistEntries: t.procedure
    .input(
      type({
        domain: type('string').describe('The domain to add to the list of allowed domains.'),
        direction: type("'inbound' | 'outbound' | 'both'").describe(
          'The direction in which to allow collaborations.',
        ),
      }),
    )
    .output(CollaborationAllowlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(type({ collaboration_whitelist_entry_id: 'string' }))
    .output(CollaborationAllowlistEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryId: t.procedure
    .input(type({ collaboration_whitelist_entry_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

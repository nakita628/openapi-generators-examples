import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletedObjectSchema, WaitlistEntrySchema } from '../components'

const t = initTRPC.create()

export const waitlistEntriesRouter = t.router({
  getWaitlistEntries: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'query?': 'string',
        'status?': "'pending' | 'invited' | 'completed' | 'rejected'",
        'order_by?': 'string',
      }),
    )
    .output(
      type({
        data: type(WaitlistEntrySchema).array(),
        total_count: type('number.integer').describe('Total number of waitlist entries'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntries: t.procedure
    .input(
      type({
        email_address: type('string').describe('The email address to add to the waitlist'),
        'notify?': type('boolean | null').describe(
          'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
        ),
      }),
    )
    .output(WaitlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWaitlistEntriesWaitlistEntryId: t.procedure
    .input(type({ waitlist_entry_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdInvite: t.procedure
    .input(
      type({
        waitlist_entry_id: 'string',
        'ignore_existing?': type('boolean | null').describe(
          "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
        ),
      }),
    )
    .output(WaitlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWaitlistEntriesWaitlistEntryIdReject: t.procedure
    .input(type({ waitlist_entry_id: 'string' }))
    .output(WaitlistEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { t, type UnwrapSchema } from 'elysia'
import { WaitlistEntrySchema } from '../../components/schemas'

export const WaitlistEntriesModel = {
  ListWaitlistEntriesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    query: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['pending', 'invited', 'completed', 'rejected'], { default: undefined }),
    ),
    order_by: t.Optional(t.String({ default: '-created_at' })),
  }),
  ListWaitlistEntriesResponse200: t.Object({
    data: t.Array(WaitlistEntrySchema),
    total_count: t.Integer({
      maximum: 9007199254740991,
      description: 'Total number of waitlist entries',
    }),
  }),
  CreateWaitlistEntryBody: t.Object({
    email_address: t.String({ description: 'The email address to add to the waitlist' }),
    notify: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
          default: true,
        }),
        t.Null(),
      ]),
    ),
  }),
  DeleteWaitlistEntryParams: t.Object({ waitlist_entry_id: t.String() }),
  InviteWaitlistEntryParams: t.Object({ waitlist_entry_id: t.String() }),
  InviteWaitlistEntryBody: t.Object({
    ignore_existing: t.Optional(
      t.Union([
        t.Boolean({
          description:
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          default: false,
        }),
        t.Null(),
      ]),
    ),
  }),
  RejectWaitlistEntryParams: t.Object({ waitlist_entry_id: t.String() }),
} as const

export type WaitlistEntriesModel = {
  [k in keyof typeof WaitlistEntriesModel]: UnwrapSchema<(typeof WaitlistEntriesModel)[k]>
}

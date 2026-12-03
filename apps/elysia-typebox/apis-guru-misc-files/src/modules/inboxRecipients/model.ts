import { t, type UnwrapSchema } from 'elysia'
import { InboxRecipientEntitySchema } from '../../components/schemas'

export const InboxRecipientsModel = {
  GetInboxRecipientsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    inbox_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetInboxRecipientsResponse200: t.Array(InboxRecipientEntitySchema),
  PostInboxRecipientsBody: t.Form({
    company: t.Optional(t.String({ example: 'Acme Ltd', description: 'Company of recipient.' })),
    inbox_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Inbox to share.',
    }),
    name: t.Optional(t.String({ example: 'John Smith', description: 'Name of recipient.' })),
    note: t.Optional(
      t.String({ example: 'Just a note.', description: 'Note to include in email.' }),
    ),
    recipient: t.String({
      example: 'johndoe@gmail.com',
      description: 'Email address to share this inbox with.',
    }),
    share_after_create: t.Optional(
      t.BooleanString({
        description: 'Set to true to share the link with the recipient upon creation.',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
} as const

export type InboxRecipientsModel = {
  [k in keyof typeof InboxRecipientsModel]: UnwrapSchema<(typeof InboxRecipientsModel)[k]>
}

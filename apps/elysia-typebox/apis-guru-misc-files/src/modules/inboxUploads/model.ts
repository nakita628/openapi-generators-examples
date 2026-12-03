import { t, type UnwrapSchema } from 'elysia'
import { InboxUploadEntitySchema } from '../../components/schemas'

export const InboxUploadsModel = {
  GetInboxUploadsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    inbox_registration_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    inbox_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetInboxUploadsResponse200: t.Array(InboxUploadEntitySchema),
} as const

export type InboxUploadsModel = {
  [k in keyof typeof InboxUploadsModel]: UnwrapSchema<(typeof InboxUploadsModel)[k]>
}

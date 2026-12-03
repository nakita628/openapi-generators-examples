import { t, type UnwrapSchema } from 'elysia'
import { As2OutgoingMessageEntitySchema } from '../../components/schemas'

export const As2OutgoingMessagesModel = {
  GetAs2OutgoingMessagesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    as2_partner_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  GetAs2OutgoingMessagesResponse200: t.Array(As2OutgoingMessageEntitySchema),
} as const

export type As2OutgoingMessagesModel = {
  [k in keyof typeof As2OutgoingMessagesModel]: UnwrapSchema<(typeof As2OutgoingMessagesModel)[k]>
}

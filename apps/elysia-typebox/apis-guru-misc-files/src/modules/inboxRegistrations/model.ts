import { t, type UnwrapSchema } from 'elysia'
import { InboxRegistrationEntitySchema } from '../../components/schemas'

export const InboxRegistrationsModel = {
  GetInboxRegistrationsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    folder_behavior_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  GetInboxRegistrationsResponse200: t.Array(InboxRegistrationEntitySchema),
} as const

export type InboxRegistrationsModel = {
  [k in keyof typeof InboxRegistrationsModel]: UnwrapSchema<(typeof InboxRegistrationsModel)[k]>
}

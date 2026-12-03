import { t, type UnwrapSchema } from 'elysia'
import { ActionNotificationExportResultEntitySchema } from '../../components/schemas'

export const ActionNotificationExportResultsModel = {
  GetActionNotificationExportResultsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    action_notification_export_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
  }),
  GetActionNotificationExportResultsResponse200: t.Array(
    ActionNotificationExportResultEntitySchema,
  ),
} as const

export type ActionNotificationExportResultsModel = {
  [k in keyof typeof ActionNotificationExportResultsModel]: UnwrapSchema<
    (typeof ActionNotificationExportResultsModel)[k]
  >
}

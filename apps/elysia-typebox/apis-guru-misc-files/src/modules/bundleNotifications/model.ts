import { t, type UnwrapSchema } from 'elysia'
import { BundleNotificationEntitySchema } from '../../components/schemas'

export const BundleNotificationsModel = {
  GetBundleNotificationsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bundle_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  GetBundleNotificationsResponse200: t.Array(BundleNotificationEntitySchema),
  PostBundleNotificationsBody: t.Form({
    bundle_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
      description: 'Bundle ID to notify on',
    }),
    notify_on_registration: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers bundle notification when a registration action occurs for it.',
      }),
    ),
    notify_on_upload: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers bundle notification when a upload action occurs for it.',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'The id of the user to notify.',
      }),
    ),
  }),
  GetBundleNotificationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteBundleNotificationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchBundleNotificationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchBundleNotificationsIdBody: t.Form({
    notify_on_registration: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers bundle notification when a registration action occurs for it.',
      }),
    ),
    notify_on_upload: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers bundle notification when a upload action occurs for it.',
      }),
    ),
  }),
} as const

export type BundleNotificationsModel = {
  [k in keyof typeof BundleNotificationsModel]: UnwrapSchema<(typeof BundleNotificationsModel)[k]>
}

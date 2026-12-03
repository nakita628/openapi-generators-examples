import { t, type UnwrapSchema } from 'elysia'
import { NotificationEntitySchema } from '../../components/schemas'

export const NotificationsModel = {
  GetNotificationsQuery: t.Object({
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
    group_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.String()),
    include_ancestors: t.Optional(t.Boolean()),
  }),
  GetNotificationsResponse200: t.Array(NotificationEntitySchema),
  PostNotificationsBody: t.Form({
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the group to notify.  Provide `user_id`, `username` or `group_id`.',
      }),
    ),
    message: t.Optional(
      t.String({
        example: 'custom notification email message',
        description: 'Custom message to include in notification emails.',
      }),
    ),
    notify_on_copy: t.Optional(
      t.BooleanString({
        description:
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
      }),
    ),
    notify_on_delete: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when deleting files from this path',
      }),
    ),
    notify_on_download: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when downloading files from this path',
      }),
    ),
    notify_on_move: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when moving files to this path',
      }),
    ),
    notify_on_upload: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when uploading new files to this path',
      }),
    ),
    notify_user_actions: t.Optional(
      t.BooleanString({
        description: 'If `true` actions initiated by the user will still result in a notification',
      }),
    ),
    path: t.Optional(t.String({ description: 'Path' })),
    recursive: t.Optional(
      t.BooleanString({
        description: 'If `true`, enable notifications for each subfolder in this path',
      }),
    ),
    send_interval: t.Optional(
      t.String({
        example: 'daily',
        description:
          'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
      }),
    ),
    trigger_by_share_recipients: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Notify when actions are performed by a share recipient?',
      }),
    ),
    triggering_filenames: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['*.jpg', 'notify_file.txt'],
        description: 'Array of filenames (possibly with wildcards) to match for action path',
      }),
    ),
    triggering_group_ids: t.Optional(
      t.ArrayQuery(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        example: [1],
        description: 'Only notify on actions made by a member of one of the specified groups',
      }),
    ),
    triggering_user_ids: t.Optional(
      t.ArrayQuery(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        example: [1],
        description: 'Only notify on actions made one of the specified users',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The id of the user to notify. Provide `user_id`, `username` or `group_id`.',
      }),
    ),
    username: t.Optional(
      t.String({
        description:
          'The username of the user to notify.  Provide `user_id`, `username` or `group_id`.',
      }),
    ),
  }),
  GetNotificationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteNotificationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchNotificationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchNotificationsIdBody: t.Form({
    message: t.Optional(
      t.String({
        example: 'custom notification email message',
        description: 'Custom message to include in notification emails.',
      }),
    ),
    notify_on_copy: t.Optional(
      t.BooleanString({
        description:
          'If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads.',
      }),
    ),
    notify_on_delete: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when deleting files from this path',
      }),
    ),
    notify_on_download: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when downloading files from this path',
      }),
    ),
    notify_on_move: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when moving files to this path',
      }),
    ),
    notify_on_upload: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Triggers notification when uploading new files to this path',
      }),
    ),
    notify_user_actions: t.Optional(
      t.BooleanString({
        description: 'If `true` actions initiated by the user will still result in a notification',
      }),
    ),
    recursive: t.Optional(
      t.BooleanString({
        description: 'If `true`, enable notifications for each subfolder in this path',
      }),
    ),
    send_interval: t.Optional(
      t.String({
        example: 'daily',
        description:
          'The time interval that notifications are aggregated by.  Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`.',
      }),
    ),
    trigger_by_share_recipients: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Notify when actions are performed by a share recipient?',
      }),
    ),
    triggering_filenames: t.Optional(
      t.ArrayQuery(t.String(), {
        example: ['*.jpg', 'notify_file.txt'],
        description: 'Array of filenames (possibly with wildcards) to match for action path',
      }),
    ),
    triggering_group_ids: t.Optional(
      t.ArrayQuery(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        example: [1],
        description: 'Only notify on actions made by a member of one of the specified groups',
      }),
    ),
    triggering_user_ids: t.Optional(
      t.ArrayQuery(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        example: [1],
        description: 'Only notify on actions made one of the specified users',
      }),
    ),
  }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}

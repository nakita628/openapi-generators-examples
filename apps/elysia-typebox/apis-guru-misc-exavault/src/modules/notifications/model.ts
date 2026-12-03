import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  listNotificationsQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(
        ['file', 'folder', 'shared_folder', 'send_receipt', 'share_receipt', 'file_drop'],
        { default: undefined },
      ),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    sort: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 25 }),
    ),
    include: t.Optional(t.UnionEnum(['resource', 'share', 'user'], { default: undefined })),
    action: t.Optional(
      t.UnionEnum(['connect', 'download', 'upload', 'delete', 'all'], {
        example: 'all',
        default: undefined,
      }),
    ),
  }),
  listNotificationsHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addNotificationHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  addNotificationBody: t.Object(
    {
      action: t.UnionEnum(['upload', 'download', 'delete', 'all'], {
        example: 'upload',
        description:
          'Type of action be notified about. Notifications will only be fired for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
        default: undefined,
      }),
      message: t.Optional(
        t.String({ description: 'Custom message to include in notification emails.' }),
      ),
      recipients: t.Optional(
        t.Array(t.String({ format: 'email' }), {
          example: ['myemail@example.com'],
          description:
            "Email addresses to send notification emails to. If not specified, sends to the current user's email address.",
        }),
      ),
      resource: t.String({
        description:
          'Resources for this notification. See details on [how to specify resources](#section/Identifying-Resources) above.',
      }),
      sendEmail: t.Boolean({
        example: true,
        description:
          'Set to true if the user should be notified by email when the notification is triggered.',
      }),
      type: t.UnionEnum(['file', 'folder'], {
        example: 'file',
        description:
          "What kind of notification you're making. Valid choices are:\n\n- **file** to monitor activity for a file resource\n- **folder** to monitor activity for a folder resource",
        default: undefined,
      }),
      usernames: t.Array(t.String(), {
        description:
          "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipient** for activity only by share recipients",
      }),
    },
    { title: 'AddNotificationRequestBody' },
  ),
  getNotificationByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getNotificationByIdQuery: t.Object({ include: t.Optional(t.String()) }),
  getNotificationByIdHeaders: t.Object({ 'ev-api-key': t.String(), 'ev-access-token': t.String() }),
  deleteNotificationByIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  deleteNotificationByIdHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
  }),
  updateNotificationByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  updateNotificationByIdHeaders: t.Object({
    'ev-api-key': t.String(),
    'ev-access-token': t.String(),
  }),
  updateNotificationByIdBody: t.Object(
    {
      action: t.Optional(
        t.UnionEnum(['upload', 'download', 'delete', 'all'], {
          example: 'all',
          description:
            'Type of action be notified about. Notifications will only be sent for the given type of action. Valid choices are **upload**, **download**, **delete** or **all** (upload/download/delete)',
          default: undefined,
        }),
      ),
      message: t.Optional(
        t.String({
          description:
            'Custom message to insert into the notification emails, along with the matching activity.',
        }),
      ),
      recipients: t.Optional(
        t.Array(t.String({ format: 'email' }), {
          example: ['myemail@example.com'],
          description:
            "Email addresses to send notification emails to. If empty, sends to the current user's email address.",
        }),
      ),
      sendEmail: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Whether an email should be sent to the recipients when matching activity happens.',
        }),
      ),
      usernames: t.Optional(
        t.Array(t.String(), {
          example: ['notice_user_all'],
          description:
            "Determines which users' actions should trigger the notification. \n\nRather than listing  individual users, you can also use 3 special options:\n\n- **notice\\_user\\_all** for activity by any user or share recipient\n- **notice\\_user\\_all\\_users** for activity only by user accounts\n- **notice\\_user\\_all\\_recipients** for activity only by share recipients",
        }),
      ),
    },
    { title: 'UpdateNotificationByIdRequestBody' },
  ),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}

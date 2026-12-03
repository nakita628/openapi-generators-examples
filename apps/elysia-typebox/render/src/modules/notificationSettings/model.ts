import { t, type UnwrapSchema } from 'elysia'
import { NotificationOverrideWithCursorSchema } from '../../components/schemas'

export const NotificationSettingsModel = {
  retrieveOwnerNotificationSettingsParams: t.Object({ ownerId: t.String() }),
  retrieveOwnerNotificationSettingsResponse200: t.Object({
    ownerId: t.String(),
    slackEnabled: t.Boolean(),
    emailEnabled: t.Boolean(),
    previewNotificationsEnabled: t.Boolean(),
    notificationsToSend: t.Unknown(),
  }),
  patchOwnerNotificationSettingsParams: t.Object({ ownerId: t.String() }),
  patchOwnerNotificationSettingsBody: t.Object({
    emailEnabled: t.Optional(t.Boolean()),
    previewNotificationsEnabled: t.Optional(t.Boolean()),
    notificationsToSend: t.Optional(
      t.UnionEnum(['none', 'failure', 'all'], { default: undefined }),
    ),
  }),
  patchOwnerNotificationSettingsResponse200: t.Unknown(),
  listNotificationOverridesQuery: t.Object({
    ownerId: t.Optional(t.Array(t.String())),
    serviceId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listNotificationOverridesResponse200: t.Array(NotificationOverrideWithCursorSchema),
  retrieveServiceNotificationOverridesParams: t.Object({ serviceId: t.String() }),
  retrieveServiceNotificationOverridesResponse200: t.Object({
    serviceId: t.String(),
    previewNotificationsEnabled: t.Unknown(),
    notificationsToSend: t.Unknown(),
  }),
  patchServiceNotificationOverridesParams: t.Object({ serviceId: t.String() }),
  patchServiceNotificationOverridesBody: t.Object({
    previewNotificationsEnabled: t.Optional(
      t.UnionEnum(['default', 'false', 'true'], { default: undefined }),
    ),
    notificationsToSend: t.Optional(
      t.UnionEnum(['default', 'none', 'failure', 'all'], { default: undefined }),
    ),
  }),
  patchServiceNotificationOverridesResponse200: t.Unknown(),
} as const

export type NotificationSettingsModel = {
  [k in keyof typeof NotificationSettingsModel]: UnwrapSchema<(typeof NotificationSettingsModel)[k]>
}

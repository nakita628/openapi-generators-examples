import { t, type UnwrapSchema } from 'elysia'
import { NotificationSchema } from '../../components/schemas'

export const RootModel = {
  ListNotificationsLegacyQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    orderField: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'One or more "field,direction" pairs, given as a single string or an array of strings.',
      }),
    ),
    topic: t.Optional(t.String()),
    search: t.Optional(t.String()),
    read: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    saved: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    createdAfter: t.Optional(t.String()),
    minimumSeverity: t.Optional(
      t.UnionEnum(['critical', 'high', 'normal', 'low'], { default: undefined }),
    ),
  }),
  CreateNotificationsLegacyResponse200: t.Array(NotificationSchema),
  GetNotificationLegacyParams: t.Object({ id: t.String() }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }

import { t } from 'elysia'

export const UrlNotificationSchema = t.Object(
  {
    notifyTime: t.Optional(
      t.String({
        description:
          'Creation timestamp for this notification. Users should _not_ specify it, the field is ignored at the request time.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['URL_NOTIFICATION_TYPE_UNSPECIFIED', 'URL_UPDATED', 'URL_DELETED'], {
        description: 'The URL life cycle event that Google is being notified about.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        description:
          'The object of this notification. The URL must be owned by the publisher of this notification and, in case of `URL_UPDATED` notifications, it _must_ be crawlable by Google.',
      }),
    ),
  },
  {
    description:
      '`UrlNotification` is the resource used in all Indexing API calls. It describes one event in the life cycle of a Web Document.',
  },
)

export const UrlNotificationMetadataSchema = t.Object(
  {
    latestRemove: t.Optional(UrlNotificationSchema),
    latestUpdate: t.Optional(UrlNotificationSchema),
    url: t.Optional(t.String({ description: 'URL to which this metadata refers.' })),
  },
  {
    description:
      'Summary of the most recent Indexing API notifications successfully received, for a given URL.',
  },
)

export const PublishUrlNotificationResponseSchema = t.Object(
  { urlNotificationMetadata: t.Optional(UrlNotificationMetadataSchema) },
  { description: 'Output for PublishUrlNotification' },
)

import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  requestHandlerAddShareBody: t.Object({
    shareWith: t.String({ description: 'The user who the share will be shared with' }),
    name: t.String({ description: 'The resource name (e.g. document.odt)' }),
    description: t.Optional(t.Union([t.String({ description: 'Share description' }), t.Null()])),
    providerId: t.String({ description: 'Resource UID on the provider side' }),
    owner: t.String({ description: 'Provider specific UID of the user who owns the resource' }),
    ownerDisplayName: t.Optional(
      t.Union([
        t.String({ description: 'Display name of the user who shared the item' }),
        t.Null(),
      ]),
    ),
    sharedBy: t.Optional(
      t.Union([
        t.String({ description: 'Provider specific UID of the user who shared the resource' }),
        t.Null(),
      ]),
    ),
    sharedByDisplayName: t.Optional(
      t.Union([
        t.String({ description: 'Display name of the user who shared the resource' }),
        t.Null(),
      ]),
    ),
    protocol: t.Object(
      {
        name: t.String(),
        options: t.Optional(t.Record(t.String(), t.Object({}))),
        webdav: t.Optional(t.Record(t.String(), t.Object({}))),
      },
      {
        description:
          "Legacy format: ['name' => 'webdav', 'options' => ['sharedSecret' => '...', 'permissions' => '...']], new single-protocol format: ['name' => 'webdav', 'webdav' => ['uri' => '...', 'sharedSecret' => '...', 'permissions' => [...]]], or multi-protocol envelope per OCM spec: ['name' => 'multi', 'webdav' => ['sharedSecret' => '...', ...], 'webapp' => [...]]",
      },
    ),
    shareType: t.String({ description: "'group' or 'user' share" }),
    resourceType: t.String({ description: "'file', 'calendar',..." }),
  }),
  requestHandlerReceiveNotificationBody: t.Object({
    notificationType: t.String({ description: 'Notification type, e.g. SHARE_ACCEPTED' }),
    resourceType: t.Optional(
      t.Union([t.String({ description: 'calendar, file, contact,...' }), t.Null()]),
    ),
    providerId: t.Optional(t.Union([t.String({ description: 'ID of the share' }), t.Null()])),
    notification: t.Optional(
      t.Union([
        t.Record(t.String(), t.Object({}), {
          description: 'The actual payload of the notification',
        }),
        t.Null(),
      ]),
    ),
    senderDomain: t.Optional(
      t.Union([t.String({ description: 'Domain of the sending server' }), t.Null()]),
    ),
    shareType: t.Optional(
      t.Union([
        t.String({ description: 'Type of the recipient the notification is about, e.g. user' }),
        t.Null(),
      ]),
    ),
  }),
  requestHandlerReceiveNotificationResponse201: t.Record(t.String(), t.Object({})),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}

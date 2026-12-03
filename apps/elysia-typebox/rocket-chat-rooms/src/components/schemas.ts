import { t } from 'elysia'

export const AttachmentSchema = t.Object({
  ts: t.Optional(t.String({ example: '1970-01-01T00:00:00.000Z' })),
  title: t.Optional(t.String()),
  title_link: t.Optional(t.String()),
  title_link_download: t.Optional(t.Boolean()),
  image_dimensions: t.Optional(
    t.Object({
      width: t.Optional(t.Integer({ maximum: 9007199254740991, example: 444 })),
      height: t.Optional(t.Integer({ maximum: 9007199254740991, example: 360 })),
    }),
  ),
  image_preview: t.Optional(t.String({ example: '/9j/2wBDAAYEBQ...' })),
  image_url: t.Optional(t.String({ example: '/file-upload/PNTaE9SBQasdpAwk2/img_1.jpg' })),
  image_type: t.Optional(t.String({ example: 'image/jpeg' })),
  image_size: t.Optional(t.Integer({ maximum: 9007199254740991, example: 26674 })),
  type: t.Optional(t.String({ example: 'file' })),
  description: t.Optional(t.String({ example: '' })),
})

export const SubscriptionSchema = t.Object({
  _id: t.Optional(t.String()),
  open: t.Optional(t.Boolean()),
  alert: t.Optional(t.Boolean()),
  unread: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  userMentions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  groupMentions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ts: t.Optional(t.String()),
  rid: t.Optional(t.String()),
  name: t.Optional(t.String()),
  fname: t.Optional(t.Union([t.String(), t.Null()])),
  t: t.Optional(t.String()),
  u: t.Optional(
    t.Object({
      _id: t.Optional(t.String()),
      username: t.Optional(t.String()),
      name: t.Optional(t.String()),
    }),
  ),
  _updatedAt: t.Optional(t.String()),
  ls: t.Optional(t.String()),
  E2EKey: t.Optional(t.String()),
  draft: t.Optional(t.String({ description: 'The unfinished message draft for the room.' })),
  threadDrafts: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
    }),
  ),
})

export const XmppFederationSchema = t.Object(
  {
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The version of the XMPP federation data.',
      }),
    ),
    role: t.Optional(
      t.String({
        example: 'host-muc',
        description:
          "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
      }),
    ),
    muc: t.Optional(
      t.String({
        example: 'xmpp-public@conference.chat.example.com',
        description:
          "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
      }),
    ),
    origin: t.Optional(
      t.String({
        example: 'chat.example.com',
        description: 'The XMPP domain of the server that hosts the room.',
      }),
    ),
  },
  {
    description:
      'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
  },
)

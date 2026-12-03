import { t, type UnwrapSchema } from 'elysia'

export const InviteLinkModel = {
  createGroupInviteLinkParams: t.Object({ Version: t.String(), group_id: t.String() }),
  createGroupInviteLinkHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  createGroupInviteLinkBody: t.Object({ messaging_product: t.Literal('whatsapp') }),
  createGroupInviteLinkResponse200: t.Object({
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
    invite_link: t.Optional(
      t.String({ example: 'https://chat.whatsapp.com/LINK_ID', description: 'Group invite link' }),
    ),
  }),
  deleteGroupInviteLinkParams: t.Object({ Version: t.String(), group_id: t.String() }),
  deleteGroupInviteLinkHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  deleteGroupInviteLinkBody: t.Object({ messaging_product: t.Literal('whatsapp') }),
  deleteGroupInviteLinkResponse200: t.Object({
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
    success: t.Optional(t.String({ example: 'true' })),
  }),
} as const

export type InviteLinkModel = {
  [k in keyof typeof InviteLinkModel]: UnwrapSchema<(typeof InviteLinkModel)[k]>
}

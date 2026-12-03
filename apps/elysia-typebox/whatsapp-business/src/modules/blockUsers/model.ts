import { t, type UnwrapSchema } from 'elysia'

export const BlockUsersModel = {
  getBlockedUsersParams: t.Object({ Version: t.String(), 'Phone-Number-ID': t.String() }),
  getBlockedUsersHeaders: t.Object({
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
  blockUserSParams: t.Object({ Version: t.String(), 'Phone-Number-ID': t.String() }),
  blockUserSHeaders: t.Object({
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
  blockUserSBody: t.Object({
    block_users: t.Optional(
      t.Array(t.Object({ user: t.Optional(t.String({ example: '+16505551234' })) }), {
        example: [{ user: '+16505551234' }],
      }),
    ),
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
  }),
  unblockUserSParams: t.Object({ Version: t.String(), 'Phone-Number-ID': t.String() }),
  unblockUserSHeaders: t.Object({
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
  unblockUserSBody: t.Object({
    block_users: t.Optional(
      t.Array(t.Object({ user: t.Optional(t.String({ example: '+16505551234' })) }), {
        example: [{ user: '+16505551234' }],
      }),
    ),
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
  }),
} as const

export type BlockUsersModel = {
  [k in keyof typeof BlockUsersModel]: UnwrapSchema<(typeof BlockUsersModel)[k]>
}

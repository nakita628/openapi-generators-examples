import { t, type UnwrapSchema } from 'elysia'

export const CallPermissionsModel = {
  checkCallPermissionsParams: t.Object({
    Version: t.String({ example: 'v21.0' }),
    'Phone-Number-ID': t.String({ example: '102290129340398' }),
  }),
  checkCallPermissionsQuery: t.Object({ user_wa_id: t.String({ example: '14085551234' }) }),
  checkCallPermissionsHeaders: t.Object({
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
} as const

export type CallPermissionsModel = {
  [k in keyof typeof CallPermissionsModel]: UnwrapSchema<(typeof CallPermissionsModel)[k]>
}

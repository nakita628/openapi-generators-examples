import { t, type UnwrapSchema } from 'elysia'

export const OfficialBusinessAccountModel = {
  getOfficialBusinessAccountStatusParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getOfficialBusinessAccountStatusQuery: t.Object({ fields: t.Optional(t.String()) }),
  getOfficialBusinessAccountStatusHeaders: t.Object({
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
  }),
  GraphWhatsAppBusinessAccountToNumberCurrentStatusOfficialBusinessAccountPostParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  GraphWhatsAppBusinessAccountToNumberCurrentStatusOfficialBusinessAccountPostHeaders: t.Object({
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
  }),
} as const

export type OfficialBusinessAccountModel = {
  [k in keyof typeof OfficialBusinessAccountModel]: UnwrapSchema<
    (typeof OfficialBusinessAccountModel)[k]
  >
}

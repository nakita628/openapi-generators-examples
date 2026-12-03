import { t, type UnwrapSchema } from 'elysia'

export const ClientWhatsappBusinessAccountsModel = {
  getClientWhatsAppBusinessAccountsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Business-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getClientWhatsAppBusinessAccountsQuery: t.Object({
    fields: t.Optional(t.String()),
    business_type: t.Optional(
      t.Array(t.UnionEnum(['STANDARD', 'PREMIUM', 'ENTERPRISE'], { default: undefined })),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    find: t.Optional(t.String()),
  }),
  getClientWhatsAppBusinessAccountsHeaders: t.Object({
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

export type ClientWhatsappBusinessAccountsModel = {
  [k in keyof typeof ClientWhatsappBusinessAccountsModel]: UnwrapSchema<
    (typeof ClientWhatsappBusinessAccountsModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'

export const OwnedWhatsappBusinessAccountsModel = {
  getOwnedWhatsAppBusinessAccountsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Business-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getOwnedWhatsAppBusinessAccountsQuery: t.Object({
    business_type: t.Optional(
      t.Array(
        t.UnionEnum(['ENTERPRISE', 'SMB'], {
          example: 'ENTERPRISE',
          description: 'Type of WhatsApp Business Account',
          default: undefined,
        }),
      ),
    ),
    after: t.Optional(t.String()),
    first: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    before: t.Optional(t.String()),
    last: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    find: t.Optional(t.String({ pattern: '^[0-9]+$' })),
  }),
  getOwnedWhatsAppBusinessAccountsHeaders: t.Object({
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

export type OwnedWhatsappBusinessAccountsModel = {
  [k in keyof typeof OwnedWhatsappBusinessAccountsModel]: UnwrapSchema<
    (typeof OwnedWhatsappBusinessAccountsModel)[k]
  >
}

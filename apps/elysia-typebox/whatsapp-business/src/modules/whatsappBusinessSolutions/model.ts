import { t, type UnwrapSchema } from 'elysia'

export const WhatsappBusinessSolutionsModel = {
  getApplicationWhatsAppBusinessSolutionsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Application-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getApplicationWhatsAppBusinessSolutionsQuery: t.Object({
    role: t.Optional(
      t.UnionEnum(['OWNER', 'PARTNER'], {
        example: 'OWNER',
        description: 'Role of the application in relation to the Multi-Partner Solution',
        default: undefined,
      }),
    ),
    fields: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  getApplicationWhatsAppBusinessSolutionsHeaders: t.Object({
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

export type WhatsappBusinessSolutionsModel = {
  [k in keyof typeof WhatsappBusinessSolutionsModel]: UnwrapSchema<
    (typeof WhatsappBusinessSolutionsModel)[k]
  >
}

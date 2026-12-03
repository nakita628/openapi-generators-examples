import { t, type UnwrapSchema } from 'elysia'

export const WhatsappCommerceSettingsModel = {
  getCommerceSettingsParams: t.Object({ Version: t.String(), 'Phone-Number-ID': t.String() }),
  getCommerceSettingsHeaders: t.Object({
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
  getCommerceSettingsResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '527759822865714' })),
          is_cart_enabled: t.Optional(t.Boolean({ example: true })),
          is_catalog_visible: t.Optional(t.Boolean({ example: true })),
        }),
        { example: [{ id: '527759822865714', is_cart_enabled: true, is_catalog_visible: true }] },
      ),
    ),
  }),
  setOrUpdateCommerceSettingsParams: t.Object({
    Version: t.String(),
    'Phone-Number-ID': t.String(),
  }),
  setOrUpdateCommerceSettingsQuery: t.Object({
    is_cart_enabled: t.Optional(t.String({ example: 'true' })),
    is_catalog_visible: t.Optional(t.String({ example: 'true' })),
  }),
  setOrUpdateCommerceSettingsHeaders: t.Object({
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
  setOrUpdateCommerceSettingsResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
} as const

export type WhatsappCommerceSettingsModel = {
  [k in keyof typeof WhatsappCommerceSettingsModel]: UnwrapSchema<
    (typeof WhatsappCommerceSettingsModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'

export const PhoneNumbersModel = {
  getWhatsAppBusinessAccountPhoneNumbersParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WABA-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getWhatsAppBusinessAccountPhoneNumbersQuery: t.Object({
    fields: t.Optional(t.String()),
    filtering: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(
        [
          'creation_time.asc',
          'creation_time.desc',
          'last_onboarded_time.asc',
          'last_onboarded_time.desc',
        ],
        { default: undefined },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  getWhatsAppBusinessAccountPhoneNumbersHeaders: t.Object({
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
  createWhatsAppBusinessAccountPhoneNumberParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WABA-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  createWhatsAppBusinessAccountPhoneNumberHeaders: t.Object({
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

export type PhoneNumbersModel = {
  [k in keyof typeof PhoneNumbersModel]: UnwrapSchema<(typeof PhoneNumbersModel)[k]>
}

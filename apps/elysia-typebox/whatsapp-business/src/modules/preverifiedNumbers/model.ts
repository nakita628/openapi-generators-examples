import { t, type UnwrapSchema } from 'elysia'

export const PreverifiedNumbersModel = {
  getPreVerifiedPhoneNumbersParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Business-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getPreVerifiedPhoneNumbersQuery: t.Object({
    fields: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    verification_status: t.Optional(
      t.UnionEnum(['VERIFIED', 'PENDING', 'FAILED', 'EXPIRED'], {
        example: 'VERIFIED',
        description: 'Current verification status of the pre-verified phone number',
        default: undefined,
      }),
    ),
    availability_status: t.Optional(
      t.UnionEnum(['AVAILABLE', 'IN_USE', 'RESERVED', 'UNAVAILABLE'], {
        example: 'AVAILABLE',
        description: 'Current availability status of the pre-verified phone number',
        default: undefined,
      }),
    ),
    country_code: t.Optional(t.String({ pattern: '^[A-Z]{2}$' })),
  }),
  getPreVerifiedPhoneNumbersHeaders: t.Object({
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

export type PreverifiedNumbersModel = {
  [k in keyof typeof PreverifiedNumbersModel]: UnwrapSchema<(typeof PreverifiedNumbersModel)[k]>
}

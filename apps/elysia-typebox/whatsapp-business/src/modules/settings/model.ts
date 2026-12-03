import { t, type UnwrapSchema } from 'elysia'
import {
  CallingSettingsRequestSchema,
  PayloadEncryptionSettingsRequestSchema,
  StorageConfigurationSettingsRequestSchema,
  UserIdentityChangeSettingsRequestSchema,
} from '../../components/schemas'

export const SettingsModel = {
  getPhoneNumberSettingsParams: t.Object({
    Version: t.String({ example: 'v22.0' }),
    'Phone-Number-ID': t.String({ example: '123456789012345' }),
  }),
  getPhoneNumberSettingsQuery: t.Object({
    include_sip_credentials: t.Optional(t.Boolean({ default: false })),
  }),
  getPhoneNumberSettingsHeaders: t.Object({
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
  updatePhoneNumberSettingsParams: t.Object({
    Version: t.String({ example: 'v22.0' }),
    'Phone-Number-ID': t.String({ example: '123456789012345' }),
  }),
  updatePhoneNumberSettingsHeaders: t.Object({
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
  updatePhoneNumberSettingsBody: t.Union([
    CallingSettingsRequestSchema,
    UserIdentityChangeSettingsRequestSchema,
    PayloadEncryptionSettingsRequestSchema,
    StorageConfigurationSettingsRequestSchema,
  ]),
  updatePhoneNumberSettingsResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
} as const

export type SettingsModel = {
  [k in keyof typeof SettingsModel]: UnwrapSchema<(typeof SettingsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { WhatsAppBusinessEncryptionInfoSchema } from '../../components/schemas'

export const WhatsappBusinessEncryptionModel = {
  getBusinessEncryptionPublicKeyParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getBusinessEncryptionPublicKeyQuery: t.Object({ fields: t.Optional(t.String()) }),
  getBusinessEncryptionPublicKeyHeaders: t.Object({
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
  getBusinessEncryptionPublicKeyResponse200: t.Object({
    data: t.Optional(t.Array(WhatsAppBusinessEncryptionInfoSchema)),
  }),
  setBusinessEncryptionPublicKeyParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  setBusinessEncryptionPublicKeyHeaders: t.Object({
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
  setBusinessEncryptionPublicKeyBody: t.Form(
    {
      business_public_key: t.String({
        example:
          '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
        description:
          'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
      }),
    },
    { description: 'Request payload for uploading business public key' },
  ),
} as const

export type WhatsappBusinessEncryptionModel = {
  [k in keyof typeof WhatsappBusinessEncryptionModel]: UnwrapSchema<
    (typeof WhatsappBusinessEncryptionModel)[k]
  >
}

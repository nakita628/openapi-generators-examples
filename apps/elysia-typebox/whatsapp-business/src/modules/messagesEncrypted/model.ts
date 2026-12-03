import { t, type UnwrapSchema } from 'elysia'

export const MessagesEncryptedModel = {
  sendEncryptedMessageParams: t.Object({
    Version: t.String({ example: 'v22.0' }),
    'Phone-Number-ID': t.String({ example: '1234567890123456' }),
  }),
  sendEncryptedMessageHeaders: t.Object({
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

export type MessagesEncryptedModel = {
  [k in keyof typeof MessagesEncryptedModel]: UnwrapSchema<(typeof MessagesEncryptedModel)[k]>
}

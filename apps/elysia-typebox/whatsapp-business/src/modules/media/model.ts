import { t, type UnwrapSchema } from 'elysia'

export const MediaModel = {
  uploadImageParams: t.Object({ Version: t.String(), 'Phone-Number-ID': t.String() }),
  uploadImageHeaders: t.Object({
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
  uploadImageBody: t.Object({
    file: t.Optional(t.String({ example: '@/local/path/file.ogg;type=ogg' })),
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
  }),
  uploadImageResponse200: t.Object({ id: t.Optional(t.String({ example: '4490709327384033' })) }),
} as const

export type MediaModel = { [k in keyof typeof MediaModel]: UnwrapSchema<(typeof MediaModel)[k]> }

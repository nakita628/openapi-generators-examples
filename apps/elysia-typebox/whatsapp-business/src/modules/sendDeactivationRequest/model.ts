import { t, type UnwrapSchema } from 'elysia'

export const SendDeactivationRequestModel = {
  sendSolutionDeactivationRequestParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Solution-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  sendSolutionDeactivationRequestHeaders: t.Object({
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

export type SendDeactivationRequestModel = {
  [k in keyof typeof SendDeactivationRequestModel]: UnwrapSchema<
    (typeof SendDeactivationRequestModel)[k]
  >
}

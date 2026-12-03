import { t, type UnwrapSchema } from 'elysia'

export const DeprecateModel = {
  deprecateFlowParams: t.Object({ Version: t.String(), 'Flow-ID': t.String() }),
  deprecateFlowHeaders: t.Object({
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
  deprecateFlowResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
} as const

export type DeprecateModel = {
  [k in keyof typeof DeprecateModel]: UnwrapSchema<(typeof DeprecateModel)[k]>
}

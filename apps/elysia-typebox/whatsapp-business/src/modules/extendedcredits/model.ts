import { t, type UnwrapSchema } from 'elysia'

export const ExtendedcreditsModel = {
  getCreditLinesParams: t.Object({ Version: t.String(), 'Business-ID': t.String() }),
  getCreditLinesHeaders: t.Object({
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
  getCreditLinesResponse200: t.Object({
    data: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.String({ example: '1972385232742146' })),
          legal_entity_name: t.Optional(t.String({ example: 'Lucky Shrub' })),
        }),
        { example: [{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }] },
      ),
    ),
  }),
} as const

export type ExtendedcreditsModel = {
  [k in keyof typeof ExtendedcreditsModel]: UnwrapSchema<(typeof ExtendedcreditsModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'

export const ParseQueryModel = {
  parseQueryQuery: t.Object({ query: t.String() }),
  parseQueryPostBody: t.Object(
    {
      query: t.String({
        example: 'sum(rate(http_requests_total[5m]))',
        description: 'Form field: The query to parse.',
      }),
    },
    { additionalProperties: false, description: 'POST request body for parse query.' },
  ),
} as const

export type ParseQueryModel = {
  [k in keyof typeof ParseQueryModel]: UnwrapSchema<(typeof ParseQueryModel)[k]>
}

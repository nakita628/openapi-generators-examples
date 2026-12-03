import { t, type UnwrapSchema } from 'elysia'

export const FormatQueryModel = {
  formatQueryQuery: t.Object({ query: t.String() }),
  formatQueryPostBody: t.Object(
    {
      query: t.String({
        example: 'sum(rate(http_requests_total[5m])) by (status)',
        description: 'Form field: The query to format.',
      }),
    },
    { additionalProperties: false, description: 'POST request body for format query.' },
  ),
} as const

export type FormatQueryModel = {
  [k in keyof typeof FormatQueryModel]: UnwrapSchema<(typeof FormatQueryModel)[k]>
}

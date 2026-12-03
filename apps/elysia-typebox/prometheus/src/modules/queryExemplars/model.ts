import { t, type UnwrapSchema } from 'elysia'

export const QueryExemplarsModel = {
  queryExemplarsQuery: t.Object({
    start: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    end: t.Optional(
      t.Union(
        [
          t.Date({ description: 'RFC3339 timestamp.' }),
          t.Number({ format: 'unixtime', description: 'Unix timestamp in seconds.' }),
        ],
        { description: 'Timestamp in RFC3339 format or Unix timestamp in seconds.' },
      ),
    ),
    query: t.String(),
  }),
  queryExemplarsPostBody: t.Object(
    {
      query: t.String({
        example: 'http_requests_total',
        description: 'Form field: The query to execute.',
      }),
      start: t.Optional(
        t.String({
          example: '2023-07-21T20:00:00.000Z',
          description: 'Form field: The start time of the query.',
        }),
      ),
      end: t.Optional(
        t.String({
          example: '2023-07-21T21:00:00.000Z',
          description: 'Form field: The end time of the query.',
        }),
      ),
    },
    { additionalProperties: false, description: 'POST request body for exemplars query.' },
  ),
} as const

export type QueryExemplarsModel = {
  [k in keyof typeof QueryExemplarsModel]: UnwrapSchema<(typeof QueryExemplarsModel)[k]>
}

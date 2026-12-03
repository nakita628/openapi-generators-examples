import { t, type UnwrapSchema } from 'elysia'

export const SeriesModel = {
  seriesQuery: t.Object({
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
    'match[]': t.Array(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  seriesPostBody: t.Object(
    {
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
      'match[]': t.ArrayQuery(t.String(), {
        example: ['{job="prometheus"}'],
        description: 'Form field: Series selector argument that selects the series to return.',
      }),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: 'Form field: The maximum number of series to return.',
        }),
      ),
    },
    { additionalProperties: false, description: 'POST request body for series query.' },
  ),
} as const

export type SeriesModel = { [k in keyof typeof SeriesModel]: UnwrapSchema<(typeof SeriesModel)[k]> }

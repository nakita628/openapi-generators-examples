import { t, type UnwrapSchema } from 'elysia'

export const LabelsModel = {
  labelsQuery: t.Object({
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
    'match[]': t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  labelsPostBody: t.Object(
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
      'match[]': t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['{job="prometheus"}'],
          description:
            'Form field: Series selector argument that selects the series from which to read the label names.',
        }),
      ),
      limit: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: 'Form field: The maximum number of label names to return.',
        }),
      ),
    },
    { additionalProperties: false, description: 'POST request body for labels query.' },
  ),
} as const

export type LabelsModel = { [k in keyof typeof LabelsModel]: UnwrapSchema<(typeof LabelsModel)[k]> }

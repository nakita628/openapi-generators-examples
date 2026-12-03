import { t, type UnwrapSchema } from 'elysia'

export const LabelModel = {
  labelValuesParams: t.Object({ name: t.String() }),
  labelValuesQuery: t.Object({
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
} as const

export type LabelModel = { [k in keyof typeof LabelModel]: UnwrapSchema<(typeof LabelModel)[k]> }

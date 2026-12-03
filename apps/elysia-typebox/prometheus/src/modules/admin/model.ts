import { t, type UnwrapSchema } from 'elysia'

export const AdminModel = {
  deleteSeriesPutQuery: t.Object({
    'match[]': t.Array(t.String()),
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
  }),
  deleteSeriesPostQuery: t.Object({
    'match[]': t.Array(t.String()),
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
  }),
  snapshotPutQuery: t.Object({ skip_head: t.Optional(t.String()) }),
  snapshotPostQuery: t.Object({ skip_head: t.Optional(t.String()) }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }

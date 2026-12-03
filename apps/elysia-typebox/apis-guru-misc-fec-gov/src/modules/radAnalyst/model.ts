import { t, type UnwrapSchema } from 'elysia'

export const RadAnalystModel = {
  getRadAnalystQuery: t.Object({
    min_assignment_update_date: t.Optional(t.Date()),
    max_assignment_update_date: t.Optional(t.Date()),
    analyst_short_id: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    email: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    title: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    name: t.Optional(t.Array(t.String())),
    telephone_ext: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    analyst_id: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
} as const

export type RadAnalystModel = {
  [k in keyof typeof RadAnalystModel]: UnwrapSchema<(typeof RadAnalystModel)[k]>
}

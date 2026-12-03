import { t, type UnwrapSchema } from 'elysia'

export const StateElectionOfficeModel = {
  getStateElectionOfficeQuery: t.Object({
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    state: t.String(),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: null })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
} as const

export type StateElectionOfficeModel = {
  [k in keyof typeof StateElectionOfficeModel]: UnwrapSchema<(typeof StateElectionOfficeModel)[k]>
}

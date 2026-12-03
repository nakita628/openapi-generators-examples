import { t, type UnwrapSchema } from 'elysia'
import { ElectionDateSchema, OffsetInfoSchema } from '../../components/schemas'

export const ElectionDatesModel = {
  getElectionDatesQuery: t.Object({
    max_update_date: t.Optional(t.Date()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    max_primary_general_date: t.Optional(t.Date()),
    min_update_date: t.Optional(t.Date()),
    max_create_date: t.Optional(t.Date()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    min_election_date: t.Optional(t.Date()),
    election_party: t.Optional(t.Array(t.String())),
    election_type_id: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_create_date: t.Optional(t.Date()),
    min_primary_general_date: t.Optional(t.Date()),
    election_year: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    election_district: t.Optional(t.Array(t.String())),
    office_sought: t.Optional(t.Array(t.UnionEnum(['H', 'S', 'P'], { default: undefined }))),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    max_election_date: t.Optional(t.Date()),
    sort: t.Optional(t.String({ default: '-election_date' })),
    election_state: t.Optional(t.Array(t.String())),
  }),
  getElectionDatesResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(t.Array(ElectionDateSchema)),
  }),
} as const

export type ElectionDatesModel = {
  [k in keyof typeof ElectionDatesModel]: UnwrapSchema<(typeof ElectionDatesModel)[k]>
}

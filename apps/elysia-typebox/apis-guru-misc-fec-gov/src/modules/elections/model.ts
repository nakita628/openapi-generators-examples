import { t, type UnwrapSchema } from 'elysia'

export const ElectionsModel = {
  getElectionsQuery: t.Object({
    office: t.UnionEnum(['house', 'senate', 'president'], { default: undefined }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    district: t.Optional(t.String()),
    state: t.Optional(t.String()),
    cycle: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_full: t.Optional(t.Boolean({ default: true })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: '-total_receipts' })),
  }),
  getElectionsSearchQuery: t.Object({
    office: t.Optional(
      t.Array(t.UnionEnum(['house', 'senate', 'president'], { default: undefined })),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.Array(t.String())),
    zip: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    state: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.Array(t.String(), { default: ['sort_order', 'district'] })),
  }),
  getElectionsSummaryQuery: t.Object({
    office: t.UnionEnum(['house', 'senate', 'president'], { default: undefined }),
    cycle: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    district: t.Optional(t.String()),
    state: t.Optional(t.String()),
    api_key: t.String({ default: 'DEMO_KEY' }),
    election_full: t.Optional(t.Boolean({ default: true })),
  }),
} as const

export type ElectionsModel = {
  [k in keyof typeof ElectionsModel]: UnwrapSchema<(typeof ElectionsModel)[k]>
}

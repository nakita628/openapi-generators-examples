import { t, type UnwrapSchema } from 'elysia'

export const CommunicationCostsModel = {
  getCommunication_costsQuery: t.Object({
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    support_oppose_indicator: t.Optional(t.Array(t.UnionEnum(['S', 'O'], { default: undefined }))),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    line_number: t.Optional(t.String()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    candidate_id: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_date: t.Optional(t.Date()),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_amount: t.Optional(t.String()),
    min_image_number: t.Optional(t.String()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    image_number: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: null })),
    max_date: t.Optional(t.Date()),
  }),
  getCommunication_costsAggregatesQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    support_oppose_indicator: t.Optional(t.UnionEnum(['S', 'O'], { default: null })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getCommunication_costsBy_candidateQuery: t.Object({
    office: t.Optional(t.UnionEnum(['house', 'senate', 'president'], { default: undefined })),
    candidate_id: t.Optional(t.Array(t.String())),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.String()),
    state: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    support_oppose: t.Optional(t.UnionEnum(['S', 'O'], { default: null })),
    election_full: t.Optional(t.Boolean({ default: true })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getCommunication_costsTotalsBy_candidateQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_full: t.Optional(t.Boolean({ default: true })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
} as const

export type CommunicationCostsModel = {
  [k in keyof typeof CommunicationCostsModel]: UnwrapSchema<(typeof CommunicationCostsModel)[k]>
}

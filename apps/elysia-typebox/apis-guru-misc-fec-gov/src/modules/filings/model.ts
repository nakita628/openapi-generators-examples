import { t, type UnwrapSchema } from 'elysia'

export const FilingsModel = {
  getFilingsQuery: t.Object({
    office: t.Optional(t.Array(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined }))),
    file_number: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    form_category: t.Optional(t.Array(t.String())),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.Array(t.String())),
    document_type: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    state: t.Optional(t.Array(t.String())),
    amendment_indicator: t.Optional(
      t.Array(t.UnionEnum(['', 'N', 'A', 'T', 'C', 'M', 'S'], { default: undefined })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    is_amended: t.Optional(t.Boolean()),
    filer_type: t.Optional(t.UnionEnum(['e-file', 'paper'], { default: undefined })),
    max_receipt_date: t.Optional(t.Date()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    primary_general_indicator: t.Optional(t.Array(t.String())),
    request_type: t.Optional(t.Array(t.String())),
    report_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    form_type: t.Optional(t.Array(t.String())),
    candidate_id: t.Optional(t.Array(t.String())),
    committee_type: t.Optional(t.String()),
    beginning_image_number: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.Array(t.String(), { default: ['-receipt_date'] })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_receipt_date: t.Optional(t.Date()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    q_filer: t.Optional(t.Array(t.String())),
    report_type: t.Optional(t.Array(t.String())),
    party: t.Optional(t.Array(t.String())),
    most_recent: t.Optional(t.Boolean()),
  }),
} as const

export type FilingsModel = {
  [k in keyof typeof FilingsModel]: UnwrapSchema<(typeof FilingsModel)[k]>
}

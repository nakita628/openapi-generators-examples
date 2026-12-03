import { t, type UnwrapSchema } from 'elysia'

export const EfileModel = {
  getEfileFilingsQuery: t.Object({
    file_number: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_receipt_date: t.Optional(t.Date()),
    max_receipt_date: t.Optional(t.Date()),
    q_filer: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-receipt_date' })),
  }),
  getEfileReportsHouseSenateQuery: t.Object({
    file_number: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_receipt_date: t.Optional(t.Date()),
    max_receipt_date: t.Optional(t.Date()),
    q_filer: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-receipt_date' })),
  }),
  getEfileReportsPacPartyQuery: t.Object({
    file_number: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_receipt_date: t.Optional(t.Date()),
    max_receipt_date: t.Optional(t.Date()),
    q_filer: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-receipt_date' })),
  }),
  getEfileReportsPresidentialQuery: t.Object({
    file_number: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_receipt_date: t.Optional(t.Date()),
    max_receipt_date: t.Optional(t.Date()),
    q_filer: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-receipt_date' })),
  }),
} as const

export type EfileModel = { [k in keyof typeof EfileModel]: UnwrapSchema<(typeof EfileModel)[k]> }

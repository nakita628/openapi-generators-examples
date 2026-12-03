import { t, type UnwrapSchema } from 'elysia'

export const CommitteesModel = {
  getCommitteesQuery: t.Object({
    designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    max_first_f1_date: t.Optional(t.Date()),
    min_first_f1_date: t.Optional(t.Date()),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    filing_frequency: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'], { default: undefined })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    state: t.Optional(t.Array(t.String())),
    sponsor_candidate_id: t.Optional(t.Array(t.String())),
    q: t.Optional(t.Array(t.String())),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    min_last_f1_date: t.Optional(t.Date()),
    candidate_id: t.Optional(t.Array(t.String())),
    committee_type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['', 'C', 'D', 'E', 'H', 'I', 'N', 'O', 'P', 'Q', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z'],
          { default: undefined },
        ),
      ),
    ),
    min_first_file_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.String({ default: 'name' })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    max_last_f1_date: t.Optional(t.Date()),
    treasurer_name: t.Optional(t.Array(t.String())),
    organization_type: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'L', 'M', 'T', 'V', 'W'], { default: undefined })),
    ),
    max_first_file_date: t.Optional(t.Date()),
    party: t.Optional(t.Array(t.String())),
  }),
} as const

export type CommitteesModel = {
  [k in keyof typeof CommitteesModel]: UnwrapSchema<(typeof CommitteesModel)[k]>
}

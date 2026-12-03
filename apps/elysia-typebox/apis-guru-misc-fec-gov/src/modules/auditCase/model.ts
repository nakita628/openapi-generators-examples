import { t, type UnwrapSchema } from 'elysia'

export const AuditCaseModel = {
  getAuditCaseQuery: t.Object({
    audit_case_id: t.Optional(t.Array(t.String())),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sub_category_id: t.Optional(t.String({ default: 'all' })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    min_election_cycle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audit_id: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    q: t.Optional(t.Array(t.String())),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_election_cycle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    candidate_id: t.Optional(t.Array(t.String())),
    committee_type: t.Optional(t.Array(t.String())),
    qq: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    committee_designation: t.Optional(t.String()),
    primary_category_id: t.Optional(t.String({ default: 'all' })),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.Array(t.String(), { default: ['-cycle', 'committee_name'] })),
  }),
} as const

export type AuditCaseModel = {
  [k in keyof typeof AuditCaseModel]: UnwrapSchema<(typeof AuditCaseModel)[k]>
}

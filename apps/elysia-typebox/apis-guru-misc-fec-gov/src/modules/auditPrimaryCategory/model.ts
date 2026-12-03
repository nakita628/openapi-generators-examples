import { t, type UnwrapSchema } from 'elysia'

export const AuditPrimaryCategoryModel = {
  getAuditPrimaryCategoryQuery: t.Object({
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    primary_category_name: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    primary_category_id: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: 'primary_category_name' })),
  }),
} as const

export type AuditPrimaryCategoryModel = {
  [k in keyof typeof AuditPrimaryCategoryModel]: UnwrapSchema<(typeof AuditPrimaryCategoryModel)[k]>
}

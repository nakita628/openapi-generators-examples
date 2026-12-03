import { t, type UnwrapSchema } from 'elysia'

export const TablesModel = {
  listTablesQuery: t.Object({
    catalog_name: t.String(),
    schema_name: t.String(),
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 50 })),
    page_token: t.Optional(t.String()),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  getTableParams: t.Object({ full_name: t.String() }),
  getTableQuery: t.Object({
    read_streaming_table_as_managed: t.Optional(t.Boolean({ default: true })),
    read_materialized_view_as_managed: t.Optional(t.Boolean({ default: true })),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  deleteTableParams: t.Object({ full_name: t.String() }),
  deleteTableResponse200: t.Unknown(),
  updateTableParams: t.Object({ full_name: t.String() }),
} as const

export type TablesModel = { [k in keyof typeof TablesModel]: UnwrapSchema<(typeof TablesModel)[k]> }

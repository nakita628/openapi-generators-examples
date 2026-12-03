import { t, type UnwrapSchema } from 'elysia'

export const SchemasModel = {
  listSchemasQuery: t.Object({
    catalog_name: t.String(),
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 1000 })),
    page_token: t.Optional(t.String()),
    include_browse: t.Optional(t.Boolean({ default: false })),
  }),
  getSchemaParams: t.Object({ full_name: t.String() }),
  getSchemaQuery: t.Object({ include_browse: t.Optional(t.Boolean({ default: false })) }),
  deleteSchemaParams: t.Object({ full_name: t.String() }),
  deleteSchemaQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  deleteSchemaResponse200: t.Unknown(),
  updateSchemaParams: t.Object({ full_name: t.String() }),
} as const

export type SchemasModel = {
  [k in keyof typeof SchemasModel]: UnwrapSchema<(typeof SchemasModel)[k]>
}

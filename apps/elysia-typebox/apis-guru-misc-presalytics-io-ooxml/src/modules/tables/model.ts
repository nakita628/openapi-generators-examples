import { t, type UnwrapSchema } from 'elysia'
import { ChildObjectsSchema } from '../../components/schemas'

export const TablesModel = {
  tables_borders_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_cells_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_tables_childobjects_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_tables_childobjects_get_idResponse200: t.Array(ChildObjectsSchema),
  tables_columns_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_tables_details_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_tables_openofficexml_get_id_updatedParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_tables_openofficexml_get_id_updatedQuery: t.Object({
    updated: t.Optional(t.Boolean({ default: true })),
  }),
  tables_tables_openofficexml_put_idParams: t.Object({ id: t.String() }),
  tables_rows_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_tables_svg_get_id_use_cacheParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  tables_tables_svg_get_id_use_cacheQuery: t.Object({
    use_cache: t.Optional(t.Boolean({ default: false })),
  }),
  tables_tables_tableupdate_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: '' }),
  }),
  tables_tables_tableupdate_put_idParams: t.Object({ id: t.String() }),
  tables_tables_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
  }),
} as const

export type TablesModel = { [k in keyof typeof TablesModel]: UnwrapSchema<(typeof TablesModel)[k]> }

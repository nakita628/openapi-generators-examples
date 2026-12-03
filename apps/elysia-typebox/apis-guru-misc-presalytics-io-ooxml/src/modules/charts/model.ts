import { t, type UnwrapSchema } from 'elysia'
import {
  ChartAxisDataTypesSchema,
  ChartPlotTypeSchema,
  ChartRowColSchema,
  ChartRowNameFormatTypesSchema,
  ChildObjectsSchema,
} from '../../components/schemas'

export const ChartsModel = {
  chart_axes_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  chart_axisdatatypes_getResponse200: t.Array(ChartAxisDataTypesSchema),
  chart_axisdatatypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  chart_axisdatatypes_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  chart_chartdata_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  charts_charts_chartupdate_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: '' }),
  }),
  charts_charts_chartupdate_put_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'The Chart Id' }),
  }),
  charts_charts_childobjects_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  charts_charts_childobjects_get_idResponse200: t.Array(ChildObjectsSchema),
  chart_columncollections_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  chart_columns_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  chart_datapoints_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  charts_charts_details_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  charts_charts_openofficexml_get_id_updatedParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  charts_charts_openofficexml_get_id_updatedQuery: t.Object({
    updated: t.Optional(t.Boolean({ default: true })),
  }),
  charts_charts_openofficexml_put_idParams: t.Object({ id: t.String() }),
  chart_plottype_getResponse200: t.Array(ChartPlotTypeSchema),
  chart_plottype_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  chart_plottype_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  chart_rowcol_getResponse200: t.Array(ChartRowColSchema),
  chart_rowcol_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  chart_rowcol_get_idParams: t.Object({ id: t.String({ format: 'uuid', description: '' }) }),
  chart_rowcollections_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  chart_rownameformattypes_getResponse200: t.Array(ChartRowNameFormatTypesSchema),
  chart_rownameformattypes_typeid_get_type_idParams: t.Object({
    type_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  chart_rownameformattypes_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: '' }),
  }),
  chart_rows_get_idParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  charts_charts_svg_get_id_use_cacheParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  charts_charts_svg_get_id_use_cacheQuery: t.Object({
    use_cache: t.Optional(t.Boolean({ default: false })),
  }),
  charts_charts_get_idParams: t.Object({
    id: t.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
  }),
} as const

export type ChartsModel = { [k in keyof typeof ChartsModel]: UnwrapSchema<(typeof ChartsModel)[k]> }

import { t, type UnwrapSchema } from 'elysia'
import {
  ChartRestApiGetSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  GetFavStarIdsSchema2Schema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  ScreenshotQuerySchemaSchema,
} from '../../components/schemas'

export const ChartModel = {
  getChartQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getChartResponse200: t.Object({
    count: t.Optional(t.Number({ description: 'The total record count on the backend' })),
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    ids: t.Optional(
      t.Array(t.String(), {
        description: "A list of item ids, useful when you don't know the column id",
      }),
    ),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    list_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    list_title: t.Optional(
      t.String({
        example: 'List Items',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
    order_columns: t.Optional(
      t.Array(t.String(), { description: 'A list of allowed columns to sort' }),
    ),
    result: t.Optional(
      t.Array(ChartRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getChartResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartResponse422: t.Object({ message: t.Optional(t.String()) }),
  getChartResponse500: t.Object({ message: t.Optional(t.String()) }),
  postChartResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ChartRestApiPostSchema),
  }),
  postChartResponse400: t.Object({ message: t.Optional(t.String()) }),
  postChartResponse401: t.Object({ message: t.Optional(t.String()) }),
  postChartResponse422: t.Object({ message: t.Optional(t.String()) }),
  postChartResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteChartQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteChartResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteChartResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteChartResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteChartResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteChartResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteChartResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChart_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getChart_infoResponse200: t.Object({
    add_columns: t.Optional(t.Object({})),
    edit_columns: t.Optional(t.Object({})),
    filters: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(
                t.String({ description: 'The filter name. Will be translated by babel' }),
              ),
              operator: t.Optional(
                t.String({ description: 'The filter operation key to use on list filters' }),
              ),
            }),
          ),
        ),
      }),
    ),
    permissions: t.Optional(
      t.Array(t.String(), { description: 'The user permissions for this API resource' }),
    ),
  }),
  getChart_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChart_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChart_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getChart_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  postChartDataResponse400: t.Object({ message: t.Optional(t.String()) }),
  postChartDataResponse401: t.Object({ message: t.Optional(t.String()) }),
  postChartDataResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartDataByCache_keyParams: t.Object({ cache_key: t.String() }),
  getChartDataByCache_keyResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartDataByCache_keyResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartDataByCache_keyResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartDataByCache_keyResponse422: t.Object({ message: t.Optional(t.String()) }),
  getChartDataByCache_keyResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getChartExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartFavorite_statusQuery: t.Object({ q: t.Optional(GetFavStarIdsSchema2Schema) }),
  getChartFavorite_statusResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartFavorite_statusResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartFavorite_statusResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartFavorite_statusResponse500: t.Object({ message: t.Optional(t.String()) }),
  postChartImportBody: t.Form({
    formData: t.Optional(t.File({ description: 'upload file (ZIP)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing databases?' })),
    passwords: t.Optional(t.String({ description: 'JSON map of passwords for each file' })),
  }),
  postChartImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postChartImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postChartImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postChartImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postChartImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getChartRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getChartRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getChartByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getChartByPkResponse200: t.Object({
    description_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice description for the column',
            description: 'The description for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    id: t.Optional(t.String({ description: 'The item id' })),
    label_columns: t.Optional(
      t.Object({
        column_name: t.Optional(
          t.String({
            example: 'A Nice label for the column',
            description: 'The label for the column name. Will be translated by babel',
          }),
        ),
      }),
    ),
    result: t.Optional(ChartRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getChartByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putChartByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putChartByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(ChartRestApiPutSchema),
  }),
  putChartByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putChartByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putChartByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putChartByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putChartByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putChartByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteChartByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteChartByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteChartByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteChartByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteChartByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteChartByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteChartByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkCache_screenshotParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getChartByPkCache_screenshotQuery: t.Object({ q: t.Optional(ScreenshotQuerySchemaSchema) }),
  getChartByPkCache_screenshotResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkCache_screenshotResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkCache_screenshotResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkCache_screenshotResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkDataParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getChartByPkDataQuery: t.Object({ format: t.Optional(t.String()), type: t.Optional(t.String()) }),
  getChartByPkDataResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkDataResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkDataResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkScreenshotByDigestParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    digest: t.String(),
  }),
  getChartByPkScreenshotByDigestResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkScreenshotByDigestResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkScreenshotByDigestResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkScreenshotByDigestResponse500: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkThumbnailByDigestParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    digest: t.String(),
  }),
  getChartByPkThumbnailByDigestResponse400: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkThumbnailByDigestResponse401: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkThumbnailByDigestResponse404: t.Object({ message: t.Optional(t.String()) }),
  getChartByPkThumbnailByDigestResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type ChartModel = { [k in keyof typeof ChartModel]: UnwrapSchema<(typeof ChartModel)[k]> }

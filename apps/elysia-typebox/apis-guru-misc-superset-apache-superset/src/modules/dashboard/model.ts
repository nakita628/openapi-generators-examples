import { t, type UnwrapSchema } from 'elysia'
import {
  ChartEntityResponseSchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  GetFavStarIdsSchema2Schema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  ThumbnailQuerySchemaSchema,
} from '../../components/schemas'

export const DashboardModel = {
  getDashboardQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getDashboardResponse200: t.Object({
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
      t.Array(DashboardRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getDashboardResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboardResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboardResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDashboardResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDashboardResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DashboardRestApiPostSchema),
  }),
  postDashboardResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDashboardResponse401: t.Object({ message: t.Optional(t.String()) }),
  postDashboardResponse404: t.Object({ message: t.Optional(t.String()) }),
  postDashboardResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteDashboardResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDashboard_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getDashboard_infoResponse200: t.Object({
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
  getDashboard_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboard_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboard_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDashboard_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDashboardExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getDashboardExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboardExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboardExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDashboardExportResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDashboardExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDashboardFavorite_statusQuery: t.Object({ q: t.Optional(GetFavStarIdsSchema2Schema) }),
  getDashboardFavorite_statusResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboardFavorite_statusResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboardFavorite_statusResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDashboardFavorite_statusResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDashboardImportBody: t.Form({
    formData: t.Optional(t.File({ description: 'upload file (ZIP or JSON)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing databases?' })),
    passwords: t.Optional(t.String({ description: 'JSON map of passwords for each file' })),
  }),
  postDashboardImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postDashboardImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDashboardImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postDashboardImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postDashboardImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDashboardRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getDashboardRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getDashboardRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboardRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboardRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDashboardRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugParams: t.Object({ id_or_slug: t.String() }),
  getDashboardById_or_slugResponse200: t.Object({
    result: t.Optional(DashboardGetResponseSchemaSchema),
  }),
  getDashboardById_or_slugResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugChartsParams: t.Object({ id_or_slug: t.String() }),
  getDashboardById_or_slugChartsResponse200: t.Object({
    result: t.Optional(t.Array(ChartEntityResponseSchemaSchema)),
  }),
  getDashboardById_or_slugChartsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugChartsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugChartsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugDatasetsParams: t.Object({ id_or_slug: t.String() }),
  getDashboardById_or_slugDatasetsResponse200: t.Object({
    result: t.Optional(t.Array(DashboardDatasetSchemaSchema)),
  }),
  getDashboardById_or_slugDatasetsResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugDatasetsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugDatasetsResponse404: t.Object({ message: t.Optional(t.String()) }),
  putDashboardById_or_slugParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  putDashboardById_or_slugResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DashboardRestApiPutSchema),
  }),
  putDashboardById_or_slugResponse400: t.Object({ message: t.Optional(t.String()) }),
  putDashboardById_or_slugResponse401: t.Object({ message: t.Optional(t.String()) }),
  putDashboardById_or_slugResponse403: t.Object({ message: t.Optional(t.String()) }),
  putDashboardById_or_slugResponse404: t.Object({ message: t.Optional(t.String()) }),
  putDashboardById_or_slugResponse422: t.Object({ message: t.Optional(t.String()) }),
  putDashboardById_or_slugResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardById_or_slugParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteDashboardById_or_slugResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardById_or_slugResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardById_or_slugResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardById_or_slugResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardById_or_slugResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteDashboardById_or_slugResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDashboardById_or_slugThumbnailByDigestParams: t.Object({
    id_or_slug: t.Integer({ maximum: 9007199254740991 }),
    digest: t.String(),
  }),
  getDashboardById_or_slugThumbnailByDigestQuery: t.Object({
    q: t.Optional(ThumbnailQuerySchemaSchema),
  }),
  getDashboardById_or_slugThumbnailByDigestResponse202: t.Object({
    message: t.Optional(t.String()),
  }),
  getDashboardById_or_slugThumbnailByDigestResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getDashboardById_or_slugThumbnailByDigestResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getDashboardById_or_slugThumbnailByDigestResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getDashboardById_or_slugThumbnailByDigestResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
} as const

export type DashboardModel = {
  [k in keyof typeof DashboardModel]: UnwrapSchema<(typeof DashboardModel)[k]>
}

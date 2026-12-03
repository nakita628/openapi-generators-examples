import { t, type UnwrapSchema } from 'elysia'
import {
  DatasetRestApiGetSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'

export const DatasetModel = {
  getDatasetQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getDatasetResponse200: t.Object({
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
      t.Array(DatasetRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getDatasetResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatasetResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatasetResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDatasetResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDatasetResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatasetRestApiPostSchema),
  }),
  postDatasetResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDatasetResponse401: t.Object({ message: t.Optional(t.String()) }),
  postDatasetResponse422: t.Object({ message: t.Optional(t.String()) }),
  postDatasetResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteDatasetResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetResponse400: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDataset_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getDataset_infoResponse200: t.Object({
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
  getDataset_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDataset_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDataset_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDataset_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatasetDistinctByColumn_nameParams: t.Object({ column_name: t.String() }),
  getDatasetDistinctByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getDatasetDistinctByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatasetDistinctByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatasetDistinctByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatasetDistinctByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatasetExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getDatasetExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatasetExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatasetExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatasetExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDatasetImportBody: t.Form({
    formData: t.Optional(t.File({ description: 'upload file (ZIP or YAML)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing datasets?' })),
    passwords: t.Optional(t.String({ description: 'JSON map of passwords for each file' })),
  }),
  postDatasetImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postDatasetImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDatasetImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postDatasetImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postDatasetImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatasetRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getDatasetRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getDatasetRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatasetRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatasetRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatasetRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getDatasetByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getDatasetByPkResponse200: t.Object({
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
    result: t.Optional(DatasetRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getDatasetByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putDatasetByPkQuery: t.Object({ override_columns: t.Optional(t.Boolean()) }),
  putDatasetByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatasetRestApiPutSchema),
  }),
  putDatasetByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteDatasetByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkColumnByColumn_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    column_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteDatasetByPkColumnByColumn_idResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkColumnByColumn_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkColumnByColumn_idResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkColumnByColumn_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkColumnByColumn_idResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkColumnByColumn_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkMetricByMetric_idParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    metric_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteDatasetByPkMetricByMetric_idResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkMetricByMetric_idResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkMetricByMetric_idResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkMetricByMetric_idResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkMetricByMetric_idResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteDatasetByPkMetricByMetric_idResponse500: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkRefreshParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putDatasetByPkRefreshResponse200: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkRefreshResponse401: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkRefreshResponse403: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkRefreshResponse404: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkRefreshResponse422: t.Object({ message: t.Optional(t.String()) }),
  putDatasetByPkRefreshResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkRelated_objectsParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getDatasetByPkRelated_objectsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkRelated_objectsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatasetByPkRelated_objectsResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type DatasetModel = {
  [k in keyof typeof DatasetModel]: UnwrapSchema<(typeof DatasetModel)[k]>
}

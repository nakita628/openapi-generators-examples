import { t, type UnwrapSchema } from 'elysia'
import {
  SavedQueryRestApiGetSchema,
  SavedQueryRestApiGetListSchema,
  SavedQueryRestApiPostSchema,
  SavedQueryRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'

export const SavedQueryModel = {
  getSaved_queryQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getSaved_queryResponse200: t.Object({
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
      t.Array(SavedQueryRestApiGetListSchema, {
        description: 'The result from the get list query',
      }),
    ),
  }),
  getSaved_queryResponse400: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryResponse401: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryResponse422: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryResponse500: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryResponse201: t.Object({
    id: t.Optional(t.String()),
    result: t.Optional(SavedQueryRestApiPostSchema),
  }),
  postSaved_queryResponse400: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryResponse401: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryResponse422: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryQuery: t.Object({ q: t.Optional(GetDeleteIdsSchemaSchema) }),
  deleteSaved_queryResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryResponse500: t.Object({ message: t.Optional(t.String()) }),
  getSaved_query_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getSaved_query_infoResponse200: t.Object({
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
  getSaved_query_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getSaved_query_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getSaved_query_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getSaved_query_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryDistinctByColumn_nameParams: t.Object({ column_name: t.String() }),
  getSaved_queryDistinctByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getSaved_queryDistinctByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryDistinctByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryDistinctByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryDistinctByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getSaved_queryExportResponse400: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryImportBody: t.Form({
    formData: t.Optional(t.File({ description: 'upload file (ZIP)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing saved queries?' })),
    passwords: t.Optional(t.String({ description: 'JSON map of passwords for each file' })),
  }),
  postSaved_queryImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postSaved_queryImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryRelatedByColumn_nameParams: t.Object({ column_name: t.String() }),
  getSaved_queryRelatedByColumn_nameQuery: t.Object({ q: t.Optional(GetRelatedSchemaSchema) }),
  getSaved_queryRelatedByColumn_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryRelatedByColumn_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryRelatedByColumn_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryRelatedByColumn_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getSaved_queryByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getSaved_queryByPkResponse200: t.Object({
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
    result: t.Optional(SavedQueryRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getSaved_queryByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getSaved_queryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putSaved_queryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putSaved_queryByPkResponse200: t.Object({ result: t.Optional(SavedQueryRestApiPutSchema) }),
  putSaved_queryByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putSaved_queryByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putSaved_queryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putSaved_queryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putSaved_queryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteSaved_queryByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteSaved_queryByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
} as const

export type SavedQueryModel = {
  [k in keyof typeof SavedQueryModel]: UnwrapSchema<(typeof SavedQueryModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import {
  DatabaseRestApiGetSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseSchemasQuerySchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
} from '../../components/schemas'

export const DatabaseModel = {
  getDatabaseQuery: t.Object({ q: t.Optional(GetListSchemaSchema) }),
  getDatabaseResponse200: t.Object({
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
      t.Array(DatabaseRestApiGetListSchema, { description: 'The result from the get list query' }),
    ),
  }),
  getDatabaseResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseResponse201: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatabaseRestApiPostSchema),
  }),
  postDatabaseResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseResponse401: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseResponse404: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabase_infoQuery: t.Object({ q: t.Optional(GetInfoSchemaSchema) }),
  getDatabase_infoResponse200: t.Object({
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
  getDatabase_infoResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatabase_infoResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabase_infoResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDatabase_infoResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseAvailableResponse200: t.Array(
    t.Object({
      available_drivers: t.Optional(
        t.Array(t.String(), { description: 'Installed drivers for the engine' }),
      ),
      default_driver: t.Optional(t.String({ description: 'Default driver for the engine' })),
      engine: t.Optional(t.String({ description: 'Name of the SQLAlchemy engine' })),
      name: t.Optional(t.String({ description: 'Name of the database' })),
      parameters: t.Optional(
        t.Object({}, { description: 'JSON schema defining the needed parameters' }),
      ),
      preferred: t.Optional(t.Boolean({ description: 'Is the database preferred?' })),
      sqlalchemy_uri_placeholder: t.Optional(
        t.String({ description: 'Example placeholder for the SQLAlchemy URI' }),
      ),
    }),
  ),
  getDatabaseAvailableResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseAvailableResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseExportQuery: t.Object({ q: t.Optional(GetExportIdsSchemaSchema) }),
  getDatabaseExportResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseExportResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseExportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseImportBody: t.Form({
    formData: t.Optional(t.File({ description: 'upload file (ZIP)' })),
    overwrite: t.Optional(t.BooleanString({ description: 'overwrite existing databases?' })),
    passwords: t.Optional(t.String({ description: 'JSON map of passwords for each file' })),
  }),
  postDatabaseImportResponse200: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseImportResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseImportResponse401: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseImportResponse422: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseImportResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseTest_connectionResponse200: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseTest_connectionResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseTest_connectionResponse422: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseTest_connectionResponse500: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseValidate_parametersResponse200: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseValidate_parametersResponse400: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseValidate_parametersResponse422: t.Object({ message: t.Optional(t.String()) }),
  postDatabaseValidate_parametersResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getDatabaseByPkQuery: t.Object({ q: t.Optional(GetItemSchemaSchema) }),
  getDatabaseByPkResponse200: t.Object({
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
    result: t.Optional(DatabaseRestApiGetSchema),
    show_columns: t.Optional(t.Array(t.String(), { description: 'A list of columns' })),
    show_title: t.Optional(
      t.String({
        example: 'Show Item Details',
        description: 'A title to render. Will be translated by babel',
      }),
    ),
  }),
  getDatabaseByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  putDatabaseByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  putDatabaseByPkResponse200: t.Object({
    id: t.Optional(t.Number()),
    result: t.Optional(DatabaseRestApiPutSchema),
  }),
  putDatabaseByPkResponse400: t.Object({ message: t.Optional(t.String()) }),
  putDatabaseByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  putDatabaseByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  putDatabaseByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  putDatabaseByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  putDatabaseByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  deleteDatabaseByPkParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  deleteDatabaseByPkResponse200: t.Object({ message: t.Optional(t.String()) }),
  deleteDatabaseByPkResponse401: t.Object({ message: t.Optional(t.String()) }),
  deleteDatabaseByPkResponse403: t.Object({ message: t.Optional(t.String()) }),
  deleteDatabaseByPkResponse404: t.Object({ message: t.Optional(t.String()) }),
  deleteDatabaseByPkResponse422: t.Object({ message: t.Optional(t.String()) }),
  deleteDatabaseByPkResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkFunction_namesParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getDatabaseByPkFunction_namesResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkFunction_namesResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkFunction_namesResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkRelated_objectsParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getDatabaseByPkRelated_objectsResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkRelated_objectsResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkRelated_objectsResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSchemasParams: t.Object({ pk: t.Integer({ maximum: 9007199254740991 }) }),
  getDatabaseByPkSchemasQuery: t.Object({ q: t.Optional(DatabaseSchemasQuerySchemaSchema) }),
  getDatabaseByPkSchemasResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSchemasResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSchemasResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSchemasResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSelect_starByTable_nameParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    table_name: t.String(),
  }),
  getDatabaseByPkSelect_starByTable_nameQuery: t.Object({ schema_name: t.String() }),
  getDatabaseByPkSelect_starByTable_nameResponse400: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSelect_starByTable_nameResponse401: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSelect_starByTable_nameResponse404: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSelect_starByTable_nameResponse422: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSelect_starByTable_nameResponse500: t.Object({ message: t.Optional(t.String()) }),
  getDatabaseByPkSelect_starByTable_nameBySchema_nameParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    table_name: t.String(),
    schema_name: t.String(),
  }),
  getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkTableByTable_nameBySchema_nameParams: t.Object({
    pk: t.Integer({ maximum: 9007199254740991 }),
    table_name: t.String(),
    schema_name: t.String(),
  }),
  getDatabaseByPkTableByTable_nameBySchema_nameResponse400: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkTableByTable_nameBySchema_nameResponse401: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkTableByTable_nameBySchema_nameResponse404: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkTableByTable_nameBySchema_nameResponse422: t.Object({
    message: t.Optional(t.String()),
  }),
  getDatabaseByPkTableByTable_nameBySchema_nameResponse500: t.Object({
    message: t.Optional(t.String()),
  }),
} as const

export type DatabaseModel = {
  [k in keyof typeof DatabaseModel]: UnwrapSchema<(typeof DatabaseModel)[k]>
}

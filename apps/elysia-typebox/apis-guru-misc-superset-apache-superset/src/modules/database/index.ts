import { Elysia, t } from 'elysia'
import {
  DatabaseFunctionNamesResponseSchema,
  DatabaseRelatedChartSchema,
  DatabaseRelatedChartsSchema,
  DatabaseRelatedDashboardSchema,
  DatabaseRelatedDashboardsSchema,
  DatabaseRelatedObjectsResponseSchema,
  DatabaseRestApiGetSchema,
  DatabaseRestApiGetListSchema,
  DatabaseRestApiPostSchema,
  DatabaseRestApiPutSchema,
  DatabaseTestConnectionSchemaSchema,
  DatabaseValidateParametersSchemaSchema,
  Meta18Schema,
  SchemasResponseSchemaSchema,
  SelectStarResponseSchemaSchema,
  TableMetadataColumnsResponseSchema,
  TableMetadataForeignKeysIndexesResponseSchema,
  TableMetadataOptionsResponseSchema,
  TableMetadataPrimaryKeyResponseSchema,
  TableMetadataResponseSchemaSchema,
  DatabaseSchemasQuerySchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
} from '../../components/schemas'
import { DatabaseModel } from './model'

export const database = new Elysia()
  .model({
    DatabaseFunctionNamesResponse: DatabaseFunctionNamesResponseSchema,
    DatabaseRelatedChart: DatabaseRelatedChartSchema,
    DatabaseRelatedCharts: DatabaseRelatedChartsSchema,
    DatabaseRelatedDashboard: DatabaseRelatedDashboardSchema,
    DatabaseRelatedDashboards: DatabaseRelatedDashboardsSchema,
    DatabaseRelatedObjectsResponse: DatabaseRelatedObjectsResponseSchema,
    DatabaseRestApiGet: DatabaseRestApiGetSchema,
    DatabaseRestApiGetList: DatabaseRestApiGetListSchema,
    DatabaseRestApiPost: DatabaseRestApiPostSchema,
    DatabaseRestApiPut: DatabaseRestApiPutSchema,
    DatabaseTestConnectionSchema: DatabaseTestConnectionSchemaSchema,
    DatabaseValidateParametersSchema: DatabaseValidateParametersSchemaSchema,
    Meta18: Meta18Schema,
    SchemasResponseSchema: SchemasResponseSchemaSchema,
    SelectStarResponseSchema: SelectStarResponseSchemaSchema,
    TableMetadataColumnsResponse: TableMetadataColumnsResponseSchema,
    TableMetadataForeignKeysIndexesResponse: TableMetadataForeignKeysIndexesResponseSchema,
    TableMetadataOptionsResponse: TableMetadataOptionsResponseSchema,
    TableMetadataPrimaryKeyResponse: TableMetadataPrimaryKeyResponseSchema,
    TableMetadataResponseSchema: TableMetadataResponseSchemaSchema,
    DatabaseSchemasQuerySchema: DatabaseSchemasQuerySchemaSchema,
    GetExportIdsSchema: GetExportIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
  })
  .get('/database', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatabaseModel.getDatabaseQuery,
    response: {
      200: DatabaseModel.getDatabaseResponse200,
      400: DatabaseModel.getDatabaseResponse400,
      401: DatabaseModel.getDatabaseResponse401,
      422: DatabaseModel.getDatabaseResponse422,
      500: DatabaseModel.getDatabaseResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get a list of models',
      operationId: 'getDatabase',
      security: [{ jwt: [] }],
    },
  })
  .post('/database', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatabaseRestApiPost',
    response: {
      201: DatabaseModel.postDatabaseResponse201,
      302: t.Void(),
      400: DatabaseModel.postDatabaseResponse400,
      401: DatabaseModel.postDatabaseResponse401,
      404: DatabaseModel.postDatabaseResponse404,
      500: DatabaseModel.postDatabaseResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Create a new Database.',
      operationId: 'postDatabase',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatabaseModel.getDatabase_infoQuery,
    response: {
      200: DatabaseModel.getDatabase_infoResponse200,
      400: DatabaseModel.getDatabase_infoResponse400,
      401: DatabaseModel.getDatabase_infoResponse401,
      422: DatabaseModel.getDatabase_infoResponse422,
      500: DatabaseModel.getDatabase_infoResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get metadata information about this API resource',
      operationId: 'getDatabase_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/available', () => { throw new Error('Not implemented') }, {
    response: {
      200: DatabaseModel.getDatabaseAvailableResponse200,
      400: DatabaseModel.getDatabaseAvailableResponse400,
      500: DatabaseModel.getDatabaseAvailableResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get names of databases currently available',
      operationId: 'getDatabaseAvailable',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatabaseModel.getDatabaseExportQuery,
    response: {
      200: t.Void(),
      401: DatabaseModel.getDatabaseExportResponse401,
      404: DatabaseModel.getDatabaseExportResponse404,
      500: DatabaseModel.getDatabaseExportResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Download database(s) and associated dataset(s) as a zip file',
      operationId: 'getDatabaseExport',
      security: [{ jwt: [] }],
    },
  })
  .post('/database/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: DatabaseModel.postDatabaseImportBody,
    response: {
      200: DatabaseModel.postDatabaseImportResponse200,
      400: DatabaseModel.postDatabaseImportResponse400,
      401: DatabaseModel.postDatabaseImportResponse401,
      422: DatabaseModel.postDatabaseImportResponse422,
      500: DatabaseModel.postDatabaseImportResponse500,
    },
    detail: { tags: ['Database'], operationId: 'postDatabaseImport', security: [{ jwt: [] }] },
  })
  .post('/database/test_connection', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatabaseTestConnectionSchema',
    response: {
      200: DatabaseModel.postDatabaseTest_connectionResponse200,
      400: DatabaseModel.postDatabaseTest_connectionResponse400,
      422: DatabaseModel.postDatabaseTest_connectionResponse422,
      500: DatabaseModel.postDatabaseTest_connectionResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Tests a database connection',
      operationId: 'postDatabaseTest_connection',
      security: [{ jwt: [] }],
    },
  })
  .post('/database/validate_parameters', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatabaseValidateParametersSchema',
    response: {
      200: DatabaseModel.postDatabaseValidate_parametersResponse200,
      400: DatabaseModel.postDatabaseValidate_parametersResponse400,
      422: DatabaseModel.postDatabaseValidate_parametersResponse422,
      500: DatabaseModel.postDatabaseValidate_parametersResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Validates parameters used to connect to a database',
      operationId: 'postDatabaseValidate_parameters',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.getDatabaseByPkParams,
    query: DatabaseModel.getDatabaseByPkQuery,
    response: {
      200: DatabaseModel.getDatabaseByPkResponse200,
      400: DatabaseModel.getDatabaseByPkResponse400,
      401: DatabaseModel.getDatabaseByPkResponse401,
      404: DatabaseModel.getDatabaseByPkResponse404,
      422: DatabaseModel.getDatabaseByPkResponse422,
      500: DatabaseModel.getDatabaseByPkResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get an item model',
      operationId: 'getDatabaseByPk',
      security: [{ jwt: [] }],
    },
  })
  .put('/database/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.putDatabaseByPkParams,
    body: 'DatabaseRestApiPut',
    response: {
      200: DatabaseModel.putDatabaseByPkResponse200,
      400: DatabaseModel.putDatabaseByPkResponse400,
      401: DatabaseModel.putDatabaseByPkResponse401,
      403: DatabaseModel.putDatabaseByPkResponse403,
      404: DatabaseModel.putDatabaseByPkResponse404,
      422: DatabaseModel.putDatabaseByPkResponse422,
      500: DatabaseModel.putDatabaseByPkResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Changes a Database.',
      operationId: 'putDatabaseByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/database/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.deleteDatabaseByPkParams,
    response: {
      200: DatabaseModel.deleteDatabaseByPkResponse200,
      401: DatabaseModel.deleteDatabaseByPkResponse401,
      403: DatabaseModel.deleteDatabaseByPkResponse403,
      404: DatabaseModel.deleteDatabaseByPkResponse404,
      422: DatabaseModel.deleteDatabaseByPkResponse422,
      500: DatabaseModel.deleteDatabaseByPkResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Deletes a Database.',
      operationId: 'deleteDatabaseByPk',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/:pk/function_names', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.getDatabaseByPkFunction_namesParams,
    response: {
      200: 'DatabaseFunctionNamesResponse',
      401: DatabaseModel.getDatabaseByPkFunction_namesResponse401,
      404: DatabaseModel.getDatabaseByPkFunction_namesResponse404,
      500: DatabaseModel.getDatabaseByPkFunction_namesResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get function names supported by a database',
      operationId: 'getDatabaseByPkFunction_names',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/:pk/related_objects', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.getDatabaseByPkRelated_objectsParams,
    response: {
      200: 'DatabaseRelatedObjectsResponse',
      401: DatabaseModel.getDatabaseByPkRelated_objectsResponse401,
      404: DatabaseModel.getDatabaseByPkRelated_objectsResponse404,
      500: DatabaseModel.getDatabaseByPkRelated_objectsResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get charts and dashboards count associated to a database',
      operationId: 'getDatabaseByPkRelated_objects',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/:pk/schemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.getDatabaseByPkSchemasParams,
    query: DatabaseModel.getDatabaseByPkSchemasQuery,
    response: {
      200: 'SchemasResponseSchema',
      400: DatabaseModel.getDatabaseByPkSchemasResponse400,
      401: DatabaseModel.getDatabaseByPkSchemasResponse401,
      404: DatabaseModel.getDatabaseByPkSchemasResponse404,
      500: DatabaseModel.getDatabaseByPkSchemasResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get all schemas from a database',
      operationId: 'getDatabaseByPkSchemas',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/:pk/select_star/:table_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.getDatabaseByPkSelect_starByTable_nameParams,
    query: DatabaseModel.getDatabaseByPkSelect_starByTable_nameQuery,
    response: {
      200: 'SelectStarResponseSchema',
      400: DatabaseModel.getDatabaseByPkSelect_starByTable_nameResponse400,
      401: DatabaseModel.getDatabaseByPkSelect_starByTable_nameResponse401,
      404: DatabaseModel.getDatabaseByPkSelect_starByTable_nameResponse404,
      422: DatabaseModel.getDatabaseByPkSelect_starByTable_nameResponse422,
      500: DatabaseModel.getDatabaseByPkSelect_starByTable_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get database select star for table',
      operationId: 'getDatabaseByPkSelect_starByTable_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/:pk/select_star/:table_name/:schema_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.getDatabaseByPkSelect_starByTable_nameBySchema_nameParams,
    response: {
      200: 'SelectStarResponseSchema',
      400: DatabaseModel.getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse400,
      401: DatabaseModel.getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse401,
      404: DatabaseModel.getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse404,
      422: DatabaseModel.getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse422,
      500: DatabaseModel.getDatabaseByPkSelect_starByTable_nameBySchema_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get database select star for table',
      operationId: 'getDatabaseByPkSelect_starByTable_nameBySchema_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/database/:pk/table/:table_name/:schema_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatabaseModel.getDatabaseByPkTableByTable_nameBySchema_nameParams,
    response: {
      200: 'TableMetadataResponseSchema',
      400: DatabaseModel.getDatabaseByPkTableByTable_nameBySchema_nameResponse400,
      401: DatabaseModel.getDatabaseByPkTableByTable_nameBySchema_nameResponse401,
      404: DatabaseModel.getDatabaseByPkTableByTable_nameBySchema_nameResponse404,
      422: DatabaseModel.getDatabaseByPkTableByTable_nameBySchema_nameResponse422,
      500: DatabaseModel.getDatabaseByPkTableByTable_nameBySchema_nameResponse500,
    },
    detail: {
      tags: ['Database'],
      description: 'Get database table metadata',
      operationId: 'getDatabaseByPkTableByTable_nameBySchema_name',
      security: [{ jwt: [] }],
    },
  })

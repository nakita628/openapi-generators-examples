import { Elysia, t } from 'elysia'
import {
  DistincResponseSchemaSchema,
  DistinctResultResponseSchema,
  Meta29Schema,
  Meta30Schema,
  Meta31Schema,
  Meta32Schema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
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
import { SavedQueryModel } from './model'

export const savedQuery = new Elysia()
  .model({
    DistincResponseSchema: DistincResponseSchemaSchema,
    DistinctResultResponse: DistinctResultResponseSchema,
    Meta29: Meta29Schema,
    Meta30: Meta30Schema,
    Meta31: Meta31Schema,
    Meta32: Meta32Schema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    SavedQueryRestApiGet: SavedQueryRestApiGetSchema,
    SavedQueryRestApiGetList: SavedQueryRestApiGetListSchema,
    SavedQueryRestApiPost: SavedQueryRestApiPostSchema,
    SavedQueryRestApiPut: SavedQueryRestApiPutSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetExportIdsSchema: GetExportIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
  })
  .get('/saved_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: SavedQueryModel.getSaved_queryQuery,
    response: {
      200: SavedQueryModel.getSaved_queryResponse200,
      400: SavedQueryModel.getSaved_queryResponse400,
      401: SavedQueryModel.getSaved_queryResponse401,
      422: SavedQueryModel.getSaved_queryResponse422,
      500: SavedQueryModel.getSaved_queryResponse500,
    },
    detail: {
      tags: ['Queries'],
      description:
        'Get a list of saved queries, use Rison or JSON query parameters for filtering, sorting, pagination and for selecting specific columns and metadata.',
      operationId: 'getSaved_query',
      security: [{ jwt: [] }],
    },
  })
  .post('/saved_query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SavedQueryRestApiPost',
    response: {
      201: SavedQueryModel.postSaved_queryResponse201,
      400: SavedQueryModel.postSaved_queryResponse400,
      401: SavedQueryModel.postSaved_queryResponse401,
      422: SavedQueryModel.postSaved_queryResponse422,
      500: SavedQueryModel.postSaved_queryResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Create a saved query',
      operationId: 'postSaved_query',
      security: [{ jwt: [] }],
    },
  })
  .delete('/saved_query', ({ query }) => { throw new Error('Not implemented') }, {
    query: SavedQueryModel.deleteSaved_queryQuery,
    response: {
      200: SavedQueryModel.deleteSaved_queryResponse200,
      401: SavedQueryModel.deleteSaved_queryResponse401,
      404: SavedQueryModel.deleteSaved_queryResponse404,
      422: SavedQueryModel.deleteSaved_queryResponse422,
      500: SavedQueryModel.deleteSaved_queryResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Deletes multiple saved queries in a bulk operation.',
      operationId: 'deleteSaved_query',
      security: [{ jwt: [] }],
    },
  })
  .get('/saved_query/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: SavedQueryModel.getSaved_query_infoQuery,
    response: {
      200: SavedQueryModel.getSaved_query_infoResponse200,
      400: SavedQueryModel.getSaved_query_infoResponse400,
      401: SavedQueryModel.getSaved_query_infoResponse401,
      422: SavedQueryModel.getSaved_query_infoResponse422,
      500: SavedQueryModel.getSaved_query_infoResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Get metadata information about this API resource',
      operationId: 'getSaved_query_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/saved_query/distinct/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SavedQueryModel.getSaved_queryDistinctByColumn_nameParams,
    query: SavedQueryModel.getSaved_queryDistinctByColumn_nameQuery,
    response: {
      200: 'DistincResponseSchema',
      400: SavedQueryModel.getSaved_queryDistinctByColumn_nameResponse400,
      401: SavedQueryModel.getSaved_queryDistinctByColumn_nameResponse401,
      404: SavedQueryModel.getSaved_queryDistinctByColumn_nameResponse404,
      500: SavedQueryModel.getSaved_queryDistinctByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      operationId: 'getSaved_queryDistinctByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/saved_query/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: SavedQueryModel.getSaved_queryExportQuery,
    response: {
      200: t.Void(),
      400: SavedQueryModel.getSaved_queryExportResponse400,
      401: SavedQueryModel.getSaved_queryExportResponse401,
      404: SavedQueryModel.getSaved_queryExportResponse404,
      500: SavedQueryModel.getSaved_queryExportResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Exports multiple saved queries and downloads them as YAML files',
      operationId: 'getSaved_queryExport',
      security: [{ jwt: [] }],
    },
  })
  .post('/saved_query/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: SavedQueryModel.postSaved_queryImportBody,
    response: {
      200: SavedQueryModel.postSaved_queryImportResponse200,
      400: SavedQueryModel.postSaved_queryImportResponse400,
      401: SavedQueryModel.postSaved_queryImportResponse401,
      422: SavedQueryModel.postSaved_queryImportResponse422,
      500: SavedQueryModel.postSaved_queryImportResponse500,
    },
    detail: { tags: ['Queries'], operationId: 'postSaved_queryImport', security: [{ jwt: [] }] },
  })
  .get('/saved_query/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SavedQueryModel.getSaved_queryRelatedByColumn_nameParams,
    query: SavedQueryModel.getSaved_queryRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: SavedQueryModel.getSaved_queryRelatedByColumn_nameResponse400,
      401: SavedQueryModel.getSaved_queryRelatedByColumn_nameResponse401,
      404: SavedQueryModel.getSaved_queryRelatedByColumn_nameResponse404,
      500: SavedQueryModel.getSaved_queryRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Queries'],
      operationId: 'getSaved_queryRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/saved_query/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SavedQueryModel.getSaved_queryByPkParams,
    query: SavedQueryModel.getSaved_queryByPkQuery,
    response: {
      200: SavedQueryModel.getSaved_queryByPkResponse200,
      400: SavedQueryModel.getSaved_queryByPkResponse400,
      401: SavedQueryModel.getSaved_queryByPkResponse401,
      404: SavedQueryModel.getSaved_queryByPkResponse404,
      422: SavedQueryModel.getSaved_queryByPkResponse422,
      500: SavedQueryModel.getSaved_queryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Get a saved query',
      operationId: 'getSaved_queryByPk',
      security: [{ jwt: [] }],
    },
  })
  .put('/saved_query/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SavedQueryModel.putSaved_queryByPkParams,
    body: 'SavedQueryRestApiPut',
    response: {
      200: SavedQueryModel.putSaved_queryByPkResponse200,
      400: SavedQueryModel.putSaved_queryByPkResponse400,
      401: SavedQueryModel.putSaved_queryByPkResponse401,
      404: SavedQueryModel.putSaved_queryByPkResponse404,
      422: SavedQueryModel.putSaved_queryByPkResponse422,
      500: SavedQueryModel.putSaved_queryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Update a saved query',
      operationId: 'putSaved_queryByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/saved_query/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: SavedQueryModel.deleteSaved_queryByPkParams,
    response: {
      200: SavedQueryModel.deleteSaved_queryByPkResponse200,
      404: SavedQueryModel.deleteSaved_queryByPkResponse404,
      422: SavedQueryModel.deleteSaved_queryByPkResponse422,
      500: SavedQueryModel.deleteSaved_queryByPkResponse500,
    },
    detail: {
      tags: ['Queries'],
      description: 'Delete saved query',
      operationId: 'deleteSaved_queryByPk',
      security: [{ jwt: [] }],
    },
  })

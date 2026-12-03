import { Elysia, t } from 'elysia'
import {
  DatasetColumnsPutSchema,
  DatasetMetricsPutSchema,
  DatasetRelatedChartSchema,
  DatasetRelatedChartsSchema,
  DatasetRelatedDashboardSchema,
  DatasetRelatedDashboardsSchema,
  DatasetRelatedObjectsResponseSchema,
  DatasetRestApiGetSchema,
  DatasetRestApiGetListSchema,
  DatasetRestApiPostSchema,
  DatasetRestApiPutSchema,
  DistincResponseSchemaSchema,
  DistinctResultResponseSchema,
  Meta19Schema,
  Meta20Schema,
  Meta21Schema,
  Meta22Schema,
  Meta23Schema,
  Meta24Schema,
  Meta25Schema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
} from '../../components/schemas'
import { DatasetModel } from './model'

export const dataset = new Elysia()
  .model({
    DatasetColumnsPut: DatasetColumnsPutSchema,
    DatasetMetricsPut: DatasetMetricsPutSchema,
    DatasetRelatedChart: DatasetRelatedChartSchema,
    DatasetRelatedCharts: DatasetRelatedChartsSchema,
    DatasetRelatedDashboard: DatasetRelatedDashboardSchema,
    DatasetRelatedDashboards: DatasetRelatedDashboardsSchema,
    DatasetRelatedObjectsResponse: DatasetRelatedObjectsResponseSchema,
    DatasetRestApiGet: DatasetRestApiGetSchema,
    DatasetRestApiGetList: DatasetRestApiGetListSchema,
    DatasetRestApiPost: DatasetRestApiPostSchema,
    DatasetRestApiPut: DatasetRestApiPutSchema,
    DistincResponseSchema: DistincResponseSchemaSchema,
    DistinctResultResponse: DistinctResultResponseSchema,
    Meta19: Meta19Schema,
    Meta20: Meta20Schema,
    Meta21: Meta21Schema,
    Meta22: Meta22Schema,
    Meta23: Meta23Schema,
    Meta24: Meta24Schema,
    Meta25: Meta25Schema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetExportIdsSchema: GetExportIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
  })
  .get('/dataset', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatasetModel.getDatasetQuery,
    response: {
      200: DatasetModel.getDatasetResponse200,
      400: DatasetModel.getDatasetResponse400,
      401: DatasetModel.getDatasetResponse401,
      422: DatasetModel.getDatasetResponse422,
      500: DatasetModel.getDatasetResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Get a list of models',
      operationId: 'getDataset',
      security: [{ jwt: [] }],
    },
  })
  .post('/dataset', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DatasetRestApiPost',
    response: {
      201: DatasetModel.postDatasetResponse201,
      400: DatasetModel.postDatasetResponse400,
      401: DatasetModel.postDatasetResponse401,
      422: DatasetModel.postDatasetResponse422,
      500: DatasetModel.postDatasetResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Create a new Dataset',
      operationId: 'postDataset',
      security: [{ jwt: [] }],
    },
  })
  .delete('/dataset', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatasetModel.deleteDatasetQuery,
    response: {
      200: DatasetModel.deleteDatasetResponse200,
      400: DatasetModel.deleteDatasetResponse400,
      401: DatasetModel.deleteDatasetResponse401,
      403: DatasetModel.deleteDatasetResponse403,
      404: DatasetModel.deleteDatasetResponse404,
      422: DatasetModel.deleteDatasetResponse422,
      500: DatasetModel.deleteDatasetResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Deletes multiple Datasets in a bulk operation.',
      operationId: 'deleteDataset',
      security: [{ jwt: [] }],
    },
  })
  .get('/dataset/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatasetModel.getDataset_infoQuery,
    response: {
      200: DatasetModel.getDataset_infoResponse200,
      400: DatasetModel.getDataset_infoResponse400,
      401: DatasetModel.getDataset_infoResponse401,
      422: DatasetModel.getDataset_infoResponse422,
      500: DatasetModel.getDataset_infoResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Get metadata information about this API resource',
      operationId: 'getDataset_info',
      security: [{ jwt: [] }],
    },
  })
  .get('/dataset/distinct/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.getDatasetDistinctByColumn_nameParams,
    query: DatasetModel.getDatasetDistinctByColumn_nameQuery,
    response: {
      200: 'DistincResponseSchema',
      400: DatasetModel.getDatasetDistinctByColumn_nameResponse400,
      401: DatasetModel.getDatasetDistinctByColumn_nameResponse401,
      404: DatasetModel.getDatasetDistinctByColumn_nameResponse404,
      500: DatasetModel.getDatasetDistinctByColumn_nameResponse500,
    },
    detail: {
      tags: ['Datasets'],
      operationId: 'getDatasetDistinctByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/dataset/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatasetModel.getDatasetExportQuery,
    response: {
      200: t.Void(),
      400: DatasetModel.getDatasetExportResponse400,
      401: DatasetModel.getDatasetExportResponse401,
      404: DatasetModel.getDatasetExportResponse404,
      500: DatasetModel.getDatasetExportResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Exports multiple datasets and downloads them as YAML files',
      operationId: 'getDatasetExport',
      security: [{ jwt: [] }],
    },
  })
  .post('/dataset/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: DatasetModel.postDatasetImportBody,
    response: {
      200: DatasetModel.postDatasetImportResponse200,
      400: DatasetModel.postDatasetImportResponse400,
      401: DatasetModel.postDatasetImportResponse401,
      422: DatasetModel.postDatasetImportResponse422,
      500: DatasetModel.postDatasetImportResponse500,
    },
    detail: { tags: ['Datasets'], operationId: 'postDatasetImport', security: [{ jwt: [] }] },
  })
  .get('/dataset/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.getDatasetRelatedByColumn_nameParams,
    query: DatasetModel.getDatasetRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: DatasetModel.getDatasetRelatedByColumn_nameResponse400,
      401: DatasetModel.getDatasetRelatedByColumn_nameResponse401,
      404: DatasetModel.getDatasetRelatedByColumn_nameResponse404,
      500: DatasetModel.getDatasetRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Datasets'],
      operationId: 'getDatasetRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/dataset/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.getDatasetByPkParams,
    query: DatasetModel.getDatasetByPkQuery,
    response: {
      200: DatasetModel.getDatasetByPkResponse200,
      400: DatasetModel.getDatasetByPkResponse400,
      401: DatasetModel.getDatasetByPkResponse401,
      404: DatasetModel.getDatasetByPkResponse404,
      422: DatasetModel.getDatasetByPkResponse422,
      500: DatasetModel.getDatasetByPkResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Get an item model',
      operationId: 'getDatasetByPk',
      security: [{ jwt: [] }],
    },
  })
  .put('/dataset/:pk', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.putDatasetByPkParams,
    query: DatasetModel.putDatasetByPkQuery,
    body: 'DatasetRestApiPut',
    response: {
      200: DatasetModel.putDatasetByPkResponse200,
      400: DatasetModel.putDatasetByPkResponse400,
      401: DatasetModel.putDatasetByPkResponse401,
      403: DatasetModel.putDatasetByPkResponse403,
      404: DatasetModel.putDatasetByPkResponse404,
      422: DatasetModel.putDatasetByPkResponse422,
      500: DatasetModel.putDatasetByPkResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Changes a Dataset',
      operationId: 'putDatasetByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/dataset/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.deleteDatasetByPkParams,
    response: {
      200: DatasetModel.deleteDatasetByPkResponse200,
      401: DatasetModel.deleteDatasetByPkResponse401,
      403: DatasetModel.deleteDatasetByPkResponse403,
      404: DatasetModel.deleteDatasetByPkResponse404,
      422: DatasetModel.deleteDatasetByPkResponse422,
      500: DatasetModel.deleteDatasetByPkResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Deletes a Dataset',
      operationId: 'deleteDatasetByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/dataset/:pk/column/:column_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.deleteDatasetByPkColumnByColumn_idParams,
    response: {
      200: DatasetModel.deleteDatasetByPkColumnByColumn_idResponse200,
      401: DatasetModel.deleteDatasetByPkColumnByColumn_idResponse401,
      403: DatasetModel.deleteDatasetByPkColumnByColumn_idResponse403,
      404: DatasetModel.deleteDatasetByPkColumnByColumn_idResponse404,
      422: DatasetModel.deleteDatasetByPkColumnByColumn_idResponse422,
      500: DatasetModel.deleteDatasetByPkColumnByColumn_idResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Delete a Dataset column',
      operationId: 'deleteDatasetByPkColumnByColumn_id',
      security: [{ jwt: [] }],
    },
  })
  .delete('/dataset/:pk/metric/:metric_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.deleteDatasetByPkMetricByMetric_idParams,
    response: {
      200: DatasetModel.deleteDatasetByPkMetricByMetric_idResponse200,
      401: DatasetModel.deleteDatasetByPkMetricByMetric_idResponse401,
      403: DatasetModel.deleteDatasetByPkMetricByMetric_idResponse403,
      404: DatasetModel.deleteDatasetByPkMetricByMetric_idResponse404,
      422: DatasetModel.deleteDatasetByPkMetricByMetric_idResponse422,
      500: DatasetModel.deleteDatasetByPkMetricByMetric_idResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Delete a Dataset metric',
      operationId: 'deleteDatasetByPkMetricByMetric_id',
      security: [{ jwt: [] }],
    },
  })
  .put('/dataset/:pk/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.putDatasetByPkRefreshParams,
    response: {
      200: DatasetModel.putDatasetByPkRefreshResponse200,
      401: DatasetModel.putDatasetByPkRefreshResponse401,
      403: DatasetModel.putDatasetByPkRefreshResponse403,
      404: DatasetModel.putDatasetByPkRefreshResponse404,
      422: DatasetModel.putDatasetByPkRefreshResponse422,
      500: DatasetModel.putDatasetByPkRefreshResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Refreshes and updates columns of a dataset',
      operationId: 'putDatasetByPkRefresh',
      security: [{ jwt: [] }],
    },
  })
  .get('/dataset/:pk/related_objects', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatasetModel.getDatasetByPkRelated_objectsParams,
    response: {
      200: 'DatasetRelatedObjectsResponse',
      401: DatasetModel.getDatasetByPkRelated_objectsResponse401,
      404: DatasetModel.getDatasetByPkRelated_objectsResponse404,
      500: DatasetModel.getDatasetByPkRelated_objectsResponse500,
    },
    detail: {
      tags: ['Datasets'],
      description: 'Get charts and dashboards count associated to a dataset',
      operationId: 'getDatasetByPkRelated_objects',
      security: [{ jwt: [] }],
    },
  })

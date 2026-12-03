import { Elysia, t } from 'elysia'
import {
  AnnotationLayerSchema,
  ChartCacheScreenshotResponseSchemaSchema,
  ChartDataAsyncResponseSchemaSchema,
  ChartDataDatasourceSchema,
  ChartDataExtrasSchema,
  ChartDataFilterSchema,
  ChartDataPostProcessingOperationSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataQueryObjectSchema,
  ChartDataResponseResultSchema,
  ChartDataResponseSchemaSchema,
  ChartFavStarResponseResultSchema,
  ChartRestApiGetSchema,
  ChartRestApiGetListSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  GetFavStarIdsSchemaSchema,
  GetFavStarIdsSchema2Schema,
  Meta10Schema,
  Meta5Schema,
  Meta6Schema,
  Meta7Schema,
  Meta8Schema,
  Meta9Schema,
  RelatedResponseSchemaSchema,
  RelatedResultResponseSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  ScreenshotQuerySchemaSchema,
} from '../../components/schemas'
import { ChartModel } from './model'

export const chart = new Elysia()
  .model({
    AnnotationLayer: AnnotationLayerSchema,
    ChartCacheScreenshotResponseSchema: ChartCacheScreenshotResponseSchemaSchema,
    ChartDataAsyncResponseSchema: ChartDataAsyncResponseSchemaSchema,
    ChartDataDatasource: ChartDataDatasourceSchema,
    ChartDataExtras: ChartDataExtrasSchema,
    ChartDataFilter: ChartDataFilterSchema,
    ChartDataPostProcessingOperation: ChartDataPostProcessingOperationSchema,
    ChartDataQueryContextSchema: ChartDataQueryContextSchemaSchema,
    ChartDataQueryObject: ChartDataQueryObjectSchema,
    ChartDataResponseResult: ChartDataResponseResultSchema,
    ChartDataResponseSchema: ChartDataResponseSchemaSchema,
    ChartFavStarResponseResult: ChartFavStarResponseResultSchema,
    ChartRestApiGet: ChartRestApiGetSchema,
    ChartRestApiGetList: ChartRestApiGetListSchema,
    ChartRestApiPost: ChartRestApiPostSchema,
    ChartRestApiPut: ChartRestApiPutSchema,
    GetFavStarIdsSchema: GetFavStarIdsSchemaSchema,
    GetFavStarIdsSchema2: GetFavStarIdsSchema2Schema,
    Meta10: Meta10Schema,
    Meta5: Meta5Schema,
    Meta6: Meta6Schema,
    Meta7: Meta7Schema,
    Meta8: Meta8Schema,
    Meta9: Meta9Schema,
    RelatedResponseSchema: RelatedResponseSchemaSchema,
    RelatedResultResponse: RelatedResultResponseSchema,
    GetDeleteIdsSchema: GetDeleteIdsSchemaSchema,
    GetExportIdsSchema: GetExportIdsSchemaSchema,
    GetInfoSchema: GetInfoSchemaSchema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
    GetRelatedSchema: GetRelatedSchemaSchema,
    ScreenshotQuerySchema: ScreenshotQuerySchemaSchema,
  })
  .get('/chart', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChartModel.getChartQuery,
    response: {
      200: ChartModel.getChartResponse200,
      400: ChartModel.getChartResponse400,
      401: ChartModel.getChartResponse401,
      422: ChartModel.getChartResponse422,
      500: ChartModel.getChartResponse500,
    },
    detail: {
      tags: ['Charts'],
      description:
        'Get a list of charts, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
      operationId: 'getChart',
      security: [{ jwt: [] }],
    },
  })
  .post('/chart', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChartRestApiPost',
    response: {
      201: ChartModel.postChartResponse201,
      400: ChartModel.postChartResponse400,
      401: ChartModel.postChartResponse401,
      422: ChartModel.postChartResponse422,
      500: ChartModel.postChartResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Create a new Chart.',
      operationId: 'postChart',
      security: [{ jwt: [] }],
    },
  })
  .delete('/chart', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChartModel.deleteChartQuery,
    response: {
      200: ChartModel.deleteChartResponse200,
      401: ChartModel.deleteChartResponse401,
      403: ChartModel.deleteChartResponse403,
      404: ChartModel.deleteChartResponse404,
      422: ChartModel.deleteChartResponse422,
      500: ChartModel.deleteChartResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Deletes multiple Charts in a bulk operation.',
      operationId: 'deleteChart',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/_info', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChartModel.getChart_infoQuery,
    response: {
      200: ChartModel.getChart_infoResponse200,
      400: ChartModel.getChart_infoResponse400,
      401: ChartModel.getChart_infoResponse401,
      422: ChartModel.getChart_infoResponse422,
      500: ChartModel.getChart_infoResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Several metadata information about chart API endpoints.',
      operationId: 'getChart_info',
      security: [{ jwt: [] }],
    },
  })
  .post('/chart/data', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ChartDataQueryContextSchema',
    response: {
      200: 'ChartDataResponseSchema',
      202: 'ChartDataAsyncResponseSchema',
      400: ChartModel.postChartDataResponse400,
      401: ChartModel.postChartDataResponse401,
      500: ChartModel.postChartDataResponse500,
    },
    detail: {
      tags: ['Charts'],
      description:
        'Takes a query context constructed in the client and returns payload data response for the given query.',
      operationId: 'postChartData',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/data/:cache_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartModel.getChartDataByCache_keyParams,
    response: {
      200: 'ChartDataResponseSchema',
      400: ChartModel.getChartDataByCache_keyResponse400,
      401: ChartModel.getChartDataByCache_keyResponse401,
      404: ChartModel.getChartDataByCache_keyResponse404,
      422: ChartModel.getChartDataByCache_keyResponse422,
      500: ChartModel.getChartDataByCache_keyResponse500,
    },
    detail: {
      tags: ['Charts'],
      description:
        'Takes a query context cache key and returns payload data response for the given query.',
      operationId: 'getChartDataByCache_key',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/export', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChartModel.getChartExportQuery,
    response: {
      200: t.Void(),
      400: ChartModel.getChartExportResponse400,
      401: ChartModel.getChartExportResponse401,
      404: ChartModel.getChartExportResponse404,
      500: ChartModel.getChartExportResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Exports multiple charts and downloads them as YAML files',
      operationId: 'getChartExport',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/favorite_status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChartModel.getChartFavorite_statusQuery,
    response: {
      200: 'GetFavStarIdsSchema',
      400: ChartModel.getChartFavorite_statusResponse400,
      401: ChartModel.getChartFavorite_statusResponse401,
      404: ChartModel.getChartFavorite_statusResponse404,
      500: ChartModel.getChartFavorite_statusResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Check favorited dashboards for current user',
      operationId: 'getChartFavorite_status',
      security: [{ jwt: [] }],
    },
  })
  .post('/chart/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ChartModel.postChartImportBody,
    response: {
      200: ChartModel.postChartImportResponse200,
      400: ChartModel.postChartImportResponse400,
      401: ChartModel.postChartImportResponse401,
      422: ChartModel.postChartImportResponse422,
      500: ChartModel.postChartImportResponse500,
    },
    detail: { tags: ['Charts'], operationId: 'postChartImport', security: [{ jwt: [] }] },
  })
  .get('/chart/related/:column_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChartModel.getChartRelatedByColumn_nameParams,
    query: ChartModel.getChartRelatedByColumn_nameQuery,
    response: {
      200: 'RelatedResponseSchema',
      400: ChartModel.getChartRelatedByColumn_nameResponse400,
      401: ChartModel.getChartRelatedByColumn_nameResponse401,
      404: ChartModel.getChartRelatedByColumn_nameResponse404,
      500: ChartModel.getChartRelatedByColumn_nameResponse500,
    },
    detail: {
      tags: ['Charts'],
      description:
        'Get a list of all possible owners for a chart. Use `owners` has the `column_name` parameter',
      operationId: 'getChartRelatedByColumn_name',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChartModel.getChartByPkParams,
    query: ChartModel.getChartByPkQuery,
    response: {
      200: ChartModel.getChartByPkResponse200,
      400: ChartModel.getChartByPkResponse400,
      401: ChartModel.getChartByPkResponse401,
      404: ChartModel.getChartByPkResponse404,
      422: ChartModel.getChartByPkResponse422,
      500: ChartModel.getChartByPkResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Get a chart detail information.',
      operationId: 'getChartByPk',
      security: [{ jwt: [] }],
    },
  })
  .put('/chart/:pk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChartModel.putChartByPkParams,
    body: 'ChartRestApiPut',
    response: {
      200: ChartModel.putChartByPkResponse200,
      400: ChartModel.putChartByPkResponse400,
      401: ChartModel.putChartByPkResponse401,
      403: ChartModel.putChartByPkResponse403,
      404: ChartModel.putChartByPkResponse404,
      422: ChartModel.putChartByPkResponse422,
      500: ChartModel.putChartByPkResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Changes a Chart.',
      operationId: 'putChartByPk',
      security: [{ jwt: [] }],
    },
  })
  .delete('/chart/:pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartModel.deleteChartByPkParams,
    response: {
      200: ChartModel.deleteChartByPkResponse200,
      401: ChartModel.deleteChartByPkResponse401,
      403: ChartModel.deleteChartByPkResponse403,
      404: ChartModel.deleteChartByPkResponse404,
      422: ChartModel.deleteChartByPkResponse422,
      500: ChartModel.deleteChartByPkResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Deletes a Chart.',
      operationId: 'deleteChartByPk',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/:pk/cache_screenshot', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChartModel.getChartByPkCache_screenshotParams,
    query: ChartModel.getChartByPkCache_screenshotQuery,
    response: {
      200: 'ChartCacheScreenshotResponseSchema',
      302: t.Void(),
      400: ChartModel.getChartByPkCache_screenshotResponse400,
      401: ChartModel.getChartByPkCache_screenshotResponse401,
      404: ChartModel.getChartByPkCache_screenshotResponse404,
      500: ChartModel.getChartByPkCache_screenshotResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Compute and cache a screenshot.',
      operationId: 'getChartByPkCache_screenshot',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/:pk/data', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChartModel.getChartByPkDataParams,
    query: ChartModel.getChartByPkDataQuery,
    response: {
      200: 'ChartDataResponseSchema',
      202: 'ChartDataAsyncResponseSchema',
      400: ChartModel.getChartByPkDataResponse400,
      401: ChartModel.getChartByPkDataResponse401,
      500: ChartModel.getChartByPkDataResponse500,
    },
    detail: {
      tags: ['Charts'],
      description:
        'Takes a chart ID and uses the query context stored when the chart was saved to return payload data response.',
      operationId: 'getChartByPkData',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/:pk/screenshot/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartModel.getChartByPkScreenshotByDigestParams,
    response: {
      200: t.Void(),
      302: t.Void(),
      400: ChartModel.getChartByPkScreenshotByDigestResponse400,
      401: ChartModel.getChartByPkScreenshotByDigestResponse401,
      404: ChartModel.getChartByPkScreenshotByDigestResponse404,
      500: ChartModel.getChartByPkScreenshotByDigestResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Get a computed screenshot from cache.',
      operationId: 'getChartByPkScreenshotByDigest',
      security: [{ jwt: [] }],
    },
  })
  .get('/chart/:pk/thumbnail/:digest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChartModel.getChartByPkThumbnailByDigestParams,
    response: {
      200: t.Void(),
      302: t.Void(),
      400: ChartModel.getChartByPkThumbnailByDigestResponse400,
      401: ChartModel.getChartByPkThumbnailByDigestResponse401,
      404: ChartModel.getChartByPkThumbnailByDigestResponse404,
      500: ChartModel.getChartByPkThumbnailByDigestResponse500,
    },
    detail: {
      tags: ['Charts'],
      description: 'Compute or get already computed chart thumbnail from cache.',
      operationId: 'getChartByPkThumbnailByDigest',
      security: [{ jwt: [] }],
    },
  })

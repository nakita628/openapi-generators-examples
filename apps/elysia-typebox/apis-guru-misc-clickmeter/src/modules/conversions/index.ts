import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoClickStreamHitSchema,
  ApiCoreDtoClickStreamHitBrowserInfoSchema,
  ApiCoreDtoClickStreamHitConversionInfoSchema,
  ApiCoreDtoClickStreamHitDatapointInfoSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoClickStreamHitLocationInfoSchema,
  ApiCoreDtoClickStreamHitOsInfoSchema,
  ApiCoreDtoClickStreamHitSourceSchema,
  ApiCoreDtoConversionsConversionSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsConversionPatchBodySchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreRequestsPatchBodySchema,
  ApiCoreRequestsPatchBodyBatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  SystemObjectSchema,
} from '../../components/schemas'
import { ConversionsModel } from './model'

export const conversions = new Elysia()
  .model({
    ApiCoreDtoAggregatedAggregatedResult: ApiCoreDtoAggregatedAggregatedResultSchema,
    ApiCoreDtoClickStreamHit: ApiCoreDtoClickStreamHitSchema,
    ApiCoreDtoClickStreamHitBrowserInfo: ApiCoreDtoClickStreamHitBrowserInfoSchema,
    ApiCoreDtoClickStreamHitConversionInfo: ApiCoreDtoClickStreamHitConversionInfoSchema,
    ApiCoreDtoClickStreamHitDatapointInfo: ApiCoreDtoClickStreamHitDatapointInfoSchema,
    ApiCoreDtoClickStreamHitListPage: ApiCoreDtoClickStreamHitListPageSchema,
    ApiCoreDtoClickStreamHitLocationInfo: ApiCoreDtoClickStreamHitLocationInfoSchema,
    ApiCoreDtoClickStreamHitOsInfo: ApiCoreDtoClickStreamHitOsInfoSchema,
    ApiCoreDtoClickStreamHitSource: ApiCoreDtoClickStreamHitSourceSchema,
    ApiCoreDtoConversionsConversion: ApiCoreDtoConversionsConversionSchema,
    ApiCoreDtoTagsTag: ApiCoreDtoTagsTagSchema,
    ApiCoreRequestsConversionPatchBody: ApiCoreRequestsConversionPatchBodySchema,
    ApiCoreRequestsGenericTextPatch: ApiCoreRequestsGenericTextPatchSchema,
    ApiCoreRequestsPatchBody: ApiCoreRequestsPatchBodySchema,
    ApiCoreRequestsPatchBodyBatch: ApiCoreRequestsPatchBodyBatchSchema,
    ApiCoreResponsesCountResponce: ApiCoreResponsesCountResponceSchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult:
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64:
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesEntityUriSystemInt64: ApiCoreResponsesEntityUriSystemInt64Schema,
    SystemObject: SystemObjectSchema,
  })
  .get('/conversions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversionsModel.Conversions_GetQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Retrieve a list of conversions',
      operationId: 'Conversions_Get',
    },
  })
  .post('/conversions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoConversionsConversion',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Create a conversion',
      operationId: 'Conversions_Put',
    },
  })
  .get('/conversions/aggregated/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversionsModel.Conversions_GetStatisticsAllListQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary:
        'Retrieve statistics about this customer for a timeframe related to a subset of conversions grouped by some temporal entity (day/week/month)',
      operationId: 'Conversions_GetStatisticsAllList',
    },
  })
  .get('/conversions/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversionsModel.Conversions_CountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Conversions'],
      summary: 'Retrieve a count of conversions',
      operationId: 'Conversions_Count',
    },
  })
  .get('/conversions/:conversionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.getConversionsByConversionIdParams,
    response: {
      200: 'ApiCoreDtoConversionsConversion',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Retrieve conversion specified by id',
      operationId: 'getConversionsByConversionId',
    },
  })
  .post('/conversions/:conversionId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_PostParams,
    body: 'ApiCoreDtoConversionsConversion',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Update conversion specified by id',
      operationId: 'Conversions_Post',
    },
  })
  .delete('/conversions/:conversionId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_DeleteParams,
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Delete conversion specified by id',
      operationId: 'Conversions_Delete',
    },
  })
  .get('/conversions/:conversionId/aggregated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_GetStatisticsSingleParams,
    query: ConversionsModel.Conversions_GetStatisticsSingleQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Conversions'],
      summary: 'Retrieve statistics about this conversion for a timeframe',
      operationId: 'Conversions_GetStatisticsSingle',
    },
  })
  .get('/conversions/:conversionId/aggregated/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_GetStatisticsListParams,
    query: ConversionsModel.Conversions_GetStatisticsListQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary:
        'Retrieve statistics about this conversion for a timeframe grouped by some temporal entity (day/week/month)',
      operationId: 'Conversions_GetStatisticsList',
    },
  })
  .get('/conversions/:conversionId/datapoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_GetDatapointsParams,
    query: ConversionsModel.Conversions_GetDatapointsQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Retrieve a list of datapoints connected to this conversion',
      operationId: 'Conversions_GetDatapoints',
    },
  })
  .put('/conversions/:conversionId/datapoints/batch/patch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.putConversionsByConversionIdDatapointsBatchPatchParams,
    body: 'ApiCoreRequestsPatchBodyBatch',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Modify the association between a conversion and multiple datapoints',
      operationId: 'putConversionsByConversionIdDatapointsBatchPatch',
    },
  })
  .get('/conversions/:conversionId/datapoints/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_GetDatapointsCountParams,
    query: ConversionsModel.Conversions_GetDatapointsCountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Conversions'],
      summary: 'Retrieve a count of datapoints connected to this conversion',
      operationId: 'Conversions_GetDatapointsCount',
    },
  })
  .put('/conversions/:conversionId/datapoints/patch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_PatchParams,
    body: 'ApiCoreRequestsConversionPatchBody',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Modify the association between a conversion and a datapoint',
      operationId: 'Conversions_Patch',
    },
  })
  .get('/conversions/:conversionId/hits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_GetHitsParams,
    query: ConversionsModel.Conversions_GetHitsQuery,
    response: { 200: 'ApiCoreDtoClickStreamHitListPage', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Conversions'],
      summary: 'Retrieve the list of events related to this conversion.',
      operationId: 'Conversions_GetHits',
    },
  })
  .put('/conversions/:conversionId/notes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversionsModel.Conversions_PatchNotesParams,
    body: 'ApiCoreRequestsGenericTextPatch',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Conversions'],
      summary: 'Fast patch the "notes" field of a conversion',
      operationId: 'Conversions_PatchNotes',
    },
  })

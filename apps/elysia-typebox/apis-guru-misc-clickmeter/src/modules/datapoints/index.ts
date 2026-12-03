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
  ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
  ApiCoreDtoDatapointsDatapointSchema,
  ApiCoreDtoDatapointsDatapointRetargetingInfoSchema,
  ApiCoreDtoDatapointsMultipleDestinationItemSchema,
  ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
  ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
  ApiCoreDtoDatapointsUniqueDestinationItemSchema,
  ApiCoreDtoDatapointsUrlByLanguageItemSchema,
  ApiCoreDtoDatapointsUrlByNationItemSchema,
  ApiCoreDtoDatapointsWeightedDestinationItemSchema,
  ApiCoreDtoEntityUriLongSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsDatapointsBatchSchema,
  ApiCoreRequestsDeleteBatchSchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
  ClickMeterInfrastructureValidationValidationFailureSchema,
  SystemObjectSchema,
} from '../../components/schemas'
import { DatapointsModel } from './model'

export const datapoints = new Elysia()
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
    ApiCoreDtoDatapointsBrowserBaseDestinationItem:
      ApiCoreDtoDatapointsBrowserBaseDestinationItemSchema,
    ApiCoreDtoDatapointsDatapoint: ApiCoreDtoDatapointsDatapointSchema,
    ApiCoreDtoDatapointsDatapointRetargetingInfo:
      ApiCoreDtoDatapointsDatapointRetargetingInfoSchema,
    ApiCoreDtoDatapointsMultipleDestinationItem: ApiCoreDtoDatapointsMultipleDestinationItemSchema,
    ApiCoreDtoDatapointsTrackingLinkSpecifics: ApiCoreDtoDatapointsTrackingLinkSpecificsSchema,
    ApiCoreDtoDatapointsTrackingPixelSpecifics: ApiCoreDtoDatapointsTrackingPixelSpecificsSchema,
    ApiCoreDtoDatapointsUniqueDestinationItem: ApiCoreDtoDatapointsUniqueDestinationItemSchema,
    ApiCoreDtoDatapointsUrlByLanguageItem: ApiCoreDtoDatapointsUrlByLanguageItemSchema,
    ApiCoreDtoDatapointsUrlByNationItem: ApiCoreDtoDatapointsUrlByNationItemSchema,
    ApiCoreDtoDatapointsWeightedDestinationItem: ApiCoreDtoDatapointsWeightedDestinationItemSchema,
    ApiCoreDtoEntityUriLong: ApiCoreDtoEntityUriLongSchema,
    ApiCoreDtoTagsTag: ApiCoreDtoTagsTagSchema,
    ApiCoreRequestsDatapointsBatch: ApiCoreRequestsDatapointsBatchSchema,
    ApiCoreRequestsDeleteBatch: ApiCoreRequestsDeleteBatchSchema,
    ApiCoreRequestsGenericTextPatch: ApiCoreRequestsGenericTextPatchSchema,
    ApiCoreResponsesCountResponce: ApiCoreResponsesCountResponceSchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult:
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64:
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesEntityUriSystemInt64: ApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64:
      ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64Schema,
    ClickMeterInfrastructureValidationValidationFailure:
      ClickMeterInfrastructureValidationValidationFailureSchema,
    SystemObject: SystemObjectSchema,
  })
  .get('/datapoints', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatapointsModel.DataPoints_GetQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary: 'List of all the datapoints associated to the user',
      operationId: 'DataPoints_Get',
    },
  })
  .post('/datapoints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoDatapointsDatapoint',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['DataPoints'], summary: 'Create a datapoint', operationId: 'DataPoints_Put' },
  })
  .get('/datapoints/aggregated', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatapointsModel.DataPoints_GetStatisticsAggregatedSingleQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['DataPoints'],
      summary: 'Retrieve statistics about this customer for a timeframe by groups',
      operationId: 'DataPoints_GetStatisticsAggregatedSingle',
    },
  })
  .get('/datapoints/aggregated/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatapointsModel.DataPoints_GetStatisticsAllListQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary:
        'Retrieve statistics about all datapoints of this customer for a timeframe grouped by some temporal entity (day/week/month)',
      operationId: 'DataPoints_GetStatisticsAllList',
    },
  })
  .put('/datapoints/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreRequestsDatapointsBatch',
    response: {
      200: 'ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary: 'Create multiple datapoints',
      operationId: 'DataPoints_BatchPut',
    },
  })
  .post('/datapoints/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreRequestsDatapointsBatch',
    response: {
      200: 'ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary: 'Update multiple datapoints',
      operationId: 'DataPoints_BatchPost',
    },
  })
  .delete('/datapoints/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreRequestsDeleteBatch',
    response: {
      200: 'ApiCoreResponsesModifyBatchItemResponceApiCoreDtoDatapointsDatapointSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary: 'Delete multiple datapoints',
      operationId: 'DataPoints_BatchDelete',
    },
  })
  .get('/datapoints/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: DatapointsModel.DataPoints_CountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['DataPoints'],
      summary: 'Count the datapoints associated to the user',
      operationId: 'DataPoints_Count',
    },
  })
  .get('/datapoints/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.getDatapointsByIdParams,
    response: { 200: 'ApiCoreDtoDatapointsDatapoint', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: { tags: ['DataPoints'], summary: 'Get a datapoint', operationId: 'getDatapointsById' },
  })
  .post('/datapoints/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.DataPoints_PostParams,
    body: 'ApiCoreDtoDatapointsDatapoint',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['DataPoints'], summary: 'Update a datapoint', operationId: 'DataPoints_Post' },
  })
  .delete('/datapoints/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.DataPoints_DeleteParams,
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary: 'Delete a datapoint',
      operationId: 'DataPoints_Delete',
    },
  })
  .get('/datapoints/:id/aggregated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.DataPoints_GetStatisticsSingleParams,
    query: DatapointsModel.DataPoints_GetStatisticsSingleQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['DataPoints'],
      summary: 'Retrieve statistics about this datapoint for a timeframe',
      operationId: 'DataPoints_GetStatisticsSingle',
    },
  })
  .get('/datapoints/:id/aggregated/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.DataPoints_GetStatisticsListParams,
    query: DatapointsModel.DataPoints_GetStatisticsListQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary:
        'Retrieve statistics about this datapoint for a timeframe grouped by some temporal entity (day/week/month)',
      operationId: 'DataPoints_GetStatisticsList',
    },
  })
  .put('/datapoints/:id/favourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.DataPoints_PatchFavouriteParams,
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary: 'Fast switch the "favourite" field of a datapoint',
      operationId: 'DataPoints_PatchFavourite',
    },
  })
  .get('/datapoints/:id/hits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.DataPoints_GetHitsParams,
    query: DatapointsModel.DataPoints_GetHitsQuery,
    response: { 200: 'ApiCoreDtoClickStreamHitListPage', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['DataPoints'],
      summary: 'Retrieve the list of events related to this datapoint.',
      operationId: 'DataPoints_GetHits',
    },
  })
  .put('/datapoints/:id/notes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: DatapointsModel.DataPoints_PatchNotesParams,
    body: 'ApiCoreRequestsGenericTextPatch',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['DataPoints'],
      summary: 'Fast patch the "notes" field of a datapoint',
      operationId: 'DataPoints_PatchNotes',
    },
  })

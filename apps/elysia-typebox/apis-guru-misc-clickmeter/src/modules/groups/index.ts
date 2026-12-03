import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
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
  ApiCoreDtoGroupsGroupSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreRequestsGenericTextPatchSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  SystemObjectSchema,
} from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({
    ApiCoreDtoAggregatedAggregatedResult: ApiCoreDtoAggregatedAggregatedResultSchema,
    ApiCoreDtoAggregatedAggregatedSummaryResult: ApiCoreDtoAggregatedAggregatedSummaryResultSchema,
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
    ApiCoreDtoGroupsGroup: ApiCoreDtoGroupsGroupSchema,
    ApiCoreDtoTagsTag: ApiCoreDtoTagsTagSchema,
    ApiCoreRequestsGenericTextPatch: ApiCoreRequestsGenericTextPatchSchema,
    ApiCoreResponsesCountResponce: ApiCoreResponsesCountResponceSchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult:
      ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResultSchema,
    ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64:
      ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
    ApiCoreResponsesEntityUriSystemInt64: ApiCoreResponsesEntityUriSystemInt64Schema,
    SystemObject: SystemObjectSchema,
  })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.Groups_GetQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'List of all the groups associated to the user.',
      operationId: 'Groups_Get',
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ApiCoreDtoGroupsGroup',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Groups'], summary: 'Create a group', operationId: 'Groups_Put' },
  })
  .get('/groups/aggregated', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.Groups_GetStatisticsAggregatedSingleQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Retrieve statistics about this customer for a timeframe by groups',
      operationId: 'Groups_GetStatisticsAggregatedSingle',
    },
  })
  .get('/groups/aggregated/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.Groups_GetStatisticsAllListQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary:
        'Retrieve statistics about all groups of this customer for a timeframe grouped by some temporal entity (day/week/month)',
      operationId: 'Groups_GetStatisticsAllList',
    },
  })
  .get('/groups/count', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.Groups_CountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Count the groups associated to the user.',
      operationId: 'Groups_Count',
    },
  })
  .get('/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.getGroupsByIdParams,
    response: { 200: 'ApiCoreDtoGroupsGroup', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: { tags: ['Groups'], summary: 'Get a group', operationId: 'getGroupsById' },
  })
  .post('/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_PostParams,
    body: 'ApiCoreDtoGroupsGroup',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: { tags: ['Groups'], summary: 'Update a group', operationId: 'Groups_Post' },
  })
  .delete('/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_DeleteParams,
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Delete group specified by id',
      operationId: 'Groups_Delete',
    },
  })
  .get('/groups/:id/aggregated', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetStatisticsSingleParams,
    query: GroupsModel.Groups_GetStatisticsSingleQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Retrieve statistics about this group for a timeframe',
      operationId: 'Groups_GetStatisticsSingle',
    },
  })
  .get('/groups/:id/aggregated/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetStatisticsListParams,
    query: GroupsModel.Groups_GetStatisticsListQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoAggregatedAggregatedResult',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary:
        'Retrieve statistics about this group for a timeframe grouped by some temporal entity (day/week/month)',
      operationId: 'Groups_GetStatisticsList',
    },
  })
  .get('/groups/:id/aggregated/summary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetDatapointsSummaryParams,
    query: GroupsModel.Groups_GetDatapointsSummaryQuery,
    response: { 200: 'ApiCoreDtoAggregatedAggregatedSummaryResult', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary:
        'Retrieve statistics about a subset of datapoints for a timeframe with datapoints data',
      operationId: 'Groups_GetDatapointsSummary',
    },
  })
  .get('/groups/:id/datapoints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetDatapointsParams,
    query: GroupsModel.Groups_GetDatapointsQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'List of all the datapoints associated to the user in this group.',
      operationId: 'Groups_GetDatapoints',
    },
  })
  .post('/groups/:id/datapoints', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_PutDatapointParams,
    body: 'ApiCoreDtoDatapointsDatapoint',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create a datapoint in this group',
      operationId: 'Groups_PutDatapoint',
    },
  })
  .get('/groups/:id/datapoints/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetDatapointsCountParams,
    query: GroupsModel.Groups_GetDatapointsCountQuery,
    response: { 200: 'ApiCoreResponsesCountResponce', 401: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Count the datapoints associated to the user in this group.',
      operationId: 'Groups_GetDatapointsCount',
    },
  })
  .put('/groups/:id/favourite', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_PatchFavouriteParams,
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Fast switch the "favourite" field of a group',
      operationId: 'Groups_PatchFavourite',
    },
  })
  .get('/groups/:id/hits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_GetHitsParams,
    query: GroupsModel.Groups_GetHitsQuery,
    response: { 200: 'ApiCoreDtoClickStreamHitListPage', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Groups'],
      summary: 'Retrieve the list of events related to this group.',
      operationId: 'Groups_GetHits',
    },
  })
  .put('/groups/:id/notes', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.Groups_PatchNotesParams,
    body: 'ApiCoreRequestsGenericTextPatch',
    response: {
      200: 'ApiCoreResponsesEntityUriSystemInt64',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Groups'],
      summary: 'Fast patch the "notes" field of a group',
      operationId: 'Groups_PatchNotes',
    },
  })

import { Elysia } from 'elysia'
import {
  AggregateMetricsSchema,
  BusinessCallsInsightsSchema,
  BusinessCallsSettingsSchema,
  DateSchema,
  HourlyMetricsSchema,
  ListBusinessCallsInsightsResponseSchema,
  WeekDayMetricsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AggregateMetrics: AggregateMetricsSchema,
    BusinessCallsInsights: BusinessCallsInsightsSchema,
    BusinessCallsSettings: BusinessCallsSettingsSchema,
    Date: DateSchema,
    HourlyMetrics: HourlyMetricsSchema,
    ListBusinessCallsInsightsResponse: ListBusinessCallsInsightsResponseSchema,
    WeekDayMetrics: WeekDayMetricsSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinesscallsLocationsGetBusinesscallssettingsParams,
    query: V1Model.mybusinessbusinesscallsLocationsGetBusinesscallssettingsQuery,
    response: { 200: 'BusinessCallsSettings' },
    detail: {
      tags: ['locations'],
      description: 'Returns the Business calls settings resource for the given location.',
      operationId: 'mybusinessbusinesscalls.locations.getBusinesscallssettings',
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinesscallsLocationsUpdateBusinesscallssettingsParams,
    query: V1Model.mybusinessbusinesscallsLocationsUpdateBusinesscallssettingsQuery,
    body: 'BusinessCallsSettings',
    response: { 200: 'BusinessCallsSettings' },
    detail: {
      tags: ['locations'],
      description: 'Updates the Business call settings for the specified location.',
      operationId: 'mybusinessbusinesscalls.locations.updateBusinesscallssettings',
    },
  })
  .get('/v1/:parent/businesscallsinsights', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.mybusinessbusinesscallsLocationsBusinesscallsinsightsListParams,
    query: V1Model.mybusinessbusinesscallsLocationsBusinesscallsinsightsListQuery,
    response: { 200: 'ListBusinessCallsInsightsResponse' },
    detail: {
      tags: ['locations'],
      description: 'Returns insights for Business calls for a location.',
      operationId: 'mybusinessbusinesscalls.locations.businesscallsinsights.list',
    },
  })

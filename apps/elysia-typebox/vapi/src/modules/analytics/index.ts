import { Elysia, t } from 'elysia'
import {
  AnalyticsOperationSchema,
  AnalyticsQuerySchema,
  AnalyticsQueryDTOSchema,
  AnalyticsQueryResultSchema,
  TimeRangeSchema,
  VariableValueGroupBySchema,
} from '../../components/schemas'
import { AnalyticsModel } from './model'

export const analytics = new Elysia()
  .model({
    AnalyticsOperation: AnalyticsOperationSchema,
    AnalyticsQuery: AnalyticsQuerySchema,
    AnalyticsQueryDTO: AnalyticsQueryDTOSchema,
    AnalyticsQueryResult: AnalyticsQueryResultSchema,
    TimeRange: TimeRangeSchema,
    VariableValueGroupBy: VariableValueGroupBySchema,
  })
  .post('/analytics', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AnalyticsQueryDTO',
    response: { 200: AnalyticsModel.AnalyticsController_queryResponse200, 201: t.Void() },
    detail: {
      tags: ['Analytics'],
      summary: 'Create Analytics Queries',
      operationId: 'AnalyticsController_query',
      security: [{ bearer: [] }],
    },
  })

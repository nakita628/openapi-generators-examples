import { Elysia } from 'elysia'
import {
  OutlierResponseSchema,
  OutliersRequestSchema,
  PlanningLevelDataDtoSchema,
  TimeSeriesOutliersResponseSchema,
} from '../../components/schemas'
import { OutlierModel } from './model'

export const outlier = new Elysia()
  .model({
    OutlierResponse: OutlierResponseSchema,
    OutliersRequest: OutliersRequestSchema,
    PlanningLevelDataDto: PlanningLevelDataDtoSchema,
    TimeSeriesOutliersResponse: TimeSeriesOutliersResponseSchema,
  })
  .post('/outlier', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OutlierModel.postOutlierHeaders,
    body: 'OutliersRequest',
    response: { 200: OutlierModel.postOutlierResponse200 },
    detail: {
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Get outlier',
      description:
        'Identify outliers (single and repetitive spikes, seasonality, masked outliers, trend and level jumps, amongst other topics) and use for cleansing of the history stream prior to forecast claculation. Depending on math model used, this approach often improves results dramatically, as it removes disturbances.',
      operationId: 'postOutlier',
    },
  })

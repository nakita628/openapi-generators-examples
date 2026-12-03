import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v2/list-federations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV2ListFederationsHeaders,
    response: {
      200: ApiModel.getApiV2ListFederationsResponse200,
      404: ApiModel.getApiV2ListFederationsResponse404,
    },
    detail: {
      tags: [],
      description: 'Returns an array of all the available federations.',
      operationId: 'getApiV2ListFederations',
    },
  })
  .get('/api/v2/list-markets', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV2ListMarketsHeaders,
    response: {
      200: ApiModel.getApiV2ListMarketsResponse200,
      404: ApiModel.getApiV2ListMarketsResponse404,
    },
    detail: {
      tags: [],
      description: 'Returns an array of all the supported prediction markets',
      operationId: 'getApiV2ListMarkets',
    },
  })
  .get('/api/v2/performance-stats', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV2PerformanceStatsHeaders,
    response: {
      200: ApiModel.getApiV2PerformanceStatsResponse200,
      404: ApiModel.getApiV2PerformanceStatsResponse404,
    },
    detail: {
      tags: [],
      description: 'Returns predictions accuracy in the last 1, 7, 14, 30 days.',
      operationId: 'getApiV2PerformanceStats',
    },
  })
  .get('/api/v2/predictions', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV2PredictionsHeaders,
    response: { 200: t.Void(), 404: ApiModel.getApiV2PredictionsResponse404 },
    detail: {
      tags: [],
      description:
        'This endpoint returns by default the next non-expired football predictions. URL parameters can be specified to show specific date in the past or future or to filter by federation and prediction market name.',
      operationId: 'getApiV2Predictions',
    },
  })
  .get('/api/v2/predictions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV2PredictionsByIdParams,
    response: {
      200: ApiModel.getApiV2PredictionsByIdResponse200,
      404: ApiModel.getApiV2PredictionsByIdResponse404,
    },
    detail: {
      tags: [],
      description: 'Returns all predictions available for a match id.',
      operationId: 'getApiV2PredictionsById',
    },
  })

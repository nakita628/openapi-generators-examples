import { Elysia } from 'elysia'
import { MetricsSchema, MetricsEndpointsSchema } from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({ Metrics: MetricsSchema, MetricsEndpoints: MetricsEndpointsSchema })
  .get('/metrics', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Metrics',
      400: MetricsModel.getMetricsResponse400,
      403: MetricsModel.getMetricsResponse403,
      404: MetricsModel.getMetricsResponse404,
      418: MetricsModel.getMetricsResponse418,
      429: MetricsModel.getMetricsResponse429,
      500: MetricsModel.getMetricsResponse500,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Blockfrost usage metrics',
      description: 'History of your Blockfrost usage metrics in the past 30 days.',
      operationId: 'getMetrics',
    },
  })
  .get('/metrics/endpoints', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'MetricsEndpoints',
      400: MetricsModel.getMetricsEndpointsResponse400,
      403: MetricsModel.getMetricsEndpointsResponse403,
      404: MetricsModel.getMetricsEndpointsResponse404,
      418: MetricsModel.getMetricsEndpointsResponse418,
      429: MetricsModel.getMetricsEndpointsResponse429,
      500: MetricsModel.getMetricsEndpointsResponse500,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Blockfrost endpoint usage metrics',
      description: 'History of your Blockfrost usage metrics per endpoint in the past 30 days.\n',
      operationId: 'getMetricsEndpoints',
    },
  })

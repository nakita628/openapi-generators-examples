import { Elysia } from 'elysia'
import { DbaasServiceMetricsModel } from './model'

export const dbaasServiceMetrics = new Elysia().post(
  '/dbaas-service-metrics/:service-name',
  ({ params, body }) => { throw new Error('Not implemented') },
  {
    params: DbaasServiceMetricsModel.getDbaasServiceMetricsParams,
    body: DbaasServiceMetricsModel.getDbaasServiceMetricsBody,
    response: { 200: DbaasServiceMetricsModel.getDbaasServiceMetricsResponse200 },
    detail: {
      tags: ['dbaas'],
      summary: 'Get metrics of DBaaS service',
      description: 'Get metrics of DBaaS service',
      operationId: 'get-dbaas-service-metrics',
    },
  },
)

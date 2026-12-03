import { Elysia } from 'elysia'
import {
  HealthSchema,
  MeasurementSchema,
  MetricSchema,
  MetricNameSchema,
  MetricsListSchema,
} from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({
    Health: HealthSchema,
    Measurement: MeasurementSchema,
    Metric: MetricSchema,
    MetricName: MetricNameSchema,
    MetricsList: MetricsListSchema,
  })
  .get('/system/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Health', 503: 'Health' },
    detail: {
      tags: ['System'],
      summary: "Get a summary of the application's health",
      description:
        'Return an indication of whether the application is working as expected (up) or needs  attention (down). \n\\> The `description` and `details` fields are reported only if the request includes an access token for a user account that has administration rights for this LGTM server.\n',
      operationId: 'getHealth',
      security: [{ 'access-token': [] }],
    },
  })
  .get('/system/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetricsList' },
    detail: {
      tags: ['System'],
      summary: 'Get the identifiers and descriptions of the usage metrics',
      description:
        'LGTM administrators can use this endpoint to list the usage metrics that are available to download.\n',
      operationId: 'getMetrics',
      security: [{ 'access-token': [] }],
    },
  })
  .get('/system/metrics/:metric-id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.getMetricParams,
    response: { 200: 'Metric' },
    detail: {
      tags: ['System'],
      summary: 'Get the computed values of the specified metric',
      description:
        'LGTM administrators can download usage data using this endpoint. The response includes up to 1000 values for the specified metric and reports the date-time that each value was calculated. There is normally one value per day.\n',
      operationId: 'getMetric',
      security: [{ 'access-token': [] }],
    },
  })

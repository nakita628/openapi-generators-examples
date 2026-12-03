import { Elysia, t } from 'elysia'
import { XMetricsEnabledModel } from './model'

export const xMetricsEnabled = new Elysia()
  .post('/x-metrics-enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Toggling API Metrics'],
      summary:
        'Disable tracking requests through our API Metrics product with the "x-readme.metrics-enabled" extension',
      description:
        'When `x-readme.metrics-enabled` is set to `false` all requests from the interactive API Explorer will not be tracked for you within our [API Metrics product](https://readme.com/metrics) and you will not see any requests on that operations reference page that may have been logged to API Metrics through one of our many SDKs.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-api-metrics',
      operationId: 'x-readme_metrics-enabled',
    },
  })
  .patch('/x-metrics-enabled', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Toggling API Metrics'],
      summary:
        'Disable tracking requests through our API Metrics product with the "x-metrics-enabled" extension',
      description:
        'When `x-metrics-enabled` is set to `false` all requests from the interactive API Explorer will not be tracked for you within our [API Metrics product](https://readme.com/metrics) and you will not see any requests on that operations reference page that may have been logged to API Metrics through one of our many SDKs.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-api-metrics',
      operationId: 'x-metrics-enabled',
    },
  })

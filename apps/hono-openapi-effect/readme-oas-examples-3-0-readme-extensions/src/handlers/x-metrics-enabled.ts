import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const xMetricsEnabledHandler = new Hono()
  .post(
    '/x-metrics-enabled',
    describeRoute({
      operationId: 'x-readme_metrics-enabled',
      summary:
        'Disable tracking requests through our API Metrics product with the "x-readme.metrics-enabled" extension',
      description:
        'When `x-readme.metrics-enabled` is set to `false` all requests from the interactive API Explorer will not be tracked for you within our [API Metrics product](https://readme.com/metrics) and you will not see any requests on that operations reference page that may have been logged to API Metrics through one of our many SDKs.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-api-metrics',
      tags: ['Toggling API Metrics'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/x-metrics-enabled',
    describeRoute({
      operationId: 'x-metrics-enabled',
      summary:
        'Disable tracking requests through our API Metrics product with the "x-metrics-enabled" extension',
      description:
        'When `x-metrics-enabled` is set to `false` all requests from the interactive API Explorer will not be tracked for you within our [API Metrics product](https://readme.com/metrics) and you will not see any requests on that operations reference page that may have been logged to API Metrics through one of our many SDKs.\n\nhttps://docs.readme.com/docs/openapi-extensions#disable-api-metrics',
      tags: ['Toggling API Metrics'],
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )

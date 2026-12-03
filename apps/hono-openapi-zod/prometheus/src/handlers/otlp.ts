import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ErrorSchema } from '../components'

export const otlpHandler = new Hono().post(
  '/otlp/v1/metrics',
  describeRoute({
    tags: ['otlp'],
    summary: 'OTLP metrics write endpoint',
    description:
      'OpenTelemetry Protocol metrics ingestion endpoint. Accepts OTLP/HTTP metrics in Protocol Buffer format.',
    operationId: 'otlpWrite',
    responses: {
      '204': { description: 'No Content' },
      default: {
        description: 'Error',
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

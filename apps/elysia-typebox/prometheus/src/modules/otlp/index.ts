import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { OtlpModel } from './model'

export const otlp = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/otlp/v1/metrics', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['otlp'],
      summary: 'OTLP metrics write endpoint',
      description:
        'OpenTelemetry Protocol metrics ingestion endpoint. Accepts OTLP/HTTP metrics in Protocol Buffer format.',
      operationId: 'otlpWrite',
    },
  })

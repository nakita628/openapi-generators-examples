import { Elysia, t } from 'elysia'
import { CodeSchema, ErrorTypeSchema, ResponseErrorSchema } from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({ Code: CodeSchema, ErrorType: ErrorTypeSchema, ResponseError: ResponseErrorSchema })
  .get('/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: 'ResponseError' },
    detail: {
      tags: ['Stats'],
      summary: 'Get prometheus metrics',
      description:
        'Retrieve metrics on the engine. See https://www.meilisearch.com/docs/learn/experimental/metrics\nCurrently, [the feature is experimental](https://www.meilisearch.com/docs/learn/experimental/overview)\nwhich means it must be enabled.',
      operationId: 'get_metrics',
      security: [{ Bearer: ['metrics.get', 'metrics.*', '*'] }],
    },
  })

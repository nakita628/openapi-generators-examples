import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { MetricsStreamModel } from './model'

export const metricsStream = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/metrics-stream/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetricsStreamModel.getOwnerMetricsStreamParams,
    response: {
      200: MetricsStreamModel.getOwnerMetricsStreamResponse200,
      400: 'Error',
      404: t.Void(),
      500: 'Error',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Retrieve metrics stream',
      description: 'Returns metrics stream information for the specified workspace.',
      operationId: 'getOwnerMetricsStream',
    },
  })
  .put('/metrics-stream/:ownerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MetricsStreamModel.upsertOwnerMetricsStreamParams,
    body: MetricsStreamModel.upsertOwnerMetricsStreamBody,
    response: {
      200: MetricsStreamModel.upsertOwnerMetricsStreamResponse200,
      400: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Create or update metrics stream',
      description: 'Creates or updates the metrics stream for the specified workspace.',
      operationId: 'upsertOwnerMetricsStream',
    },
  })
  .delete('/metrics-stream/:ownerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetricsStreamModel.deleteOwnerMetricsStreamParams,
    response: { 204: t.Void(), 400: 'Error', 404: t.Void(), 500: 'Error' },
    detail: {
      tags: ['Metrics'],
      summary: 'Delete metrics stream',
      description: 'Deletes the metrics stream for the specified workspace.',
      operationId: 'deleteOwnerMetricsStream',
    },
  })

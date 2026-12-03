import { Elysia } from 'elysia'
import {
  ApiStatusMessageSchema,
  HealthCheckItemSchema,
  HealthCheckResponseSchema,
} from '../../components/schemas'
import { ReadyModel } from './model'

export const ready = new Elysia()
  .model({
    ApiStatusMessage: ApiStatusMessageSchema,
    HealthCheckItem: HealthCheckItemSchema,
    HealthCheckResponse: HealthCheckResponseSchema,
  })
  .get('/ready', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthCheckResponse', 405: 'ApiStatusMessage', 503: 'ApiStatusMessage' },
    detail: {
      tags: ['Health Checking'],
      summary: 'Check if the Tyk Gateway is ready to serve requests.',
      description:
        'The `/ready` endpoint is used for readiness checks and can be renamed using the `readiness_check_endpoint_name` configuration option.',
      operationId: 'ready',
    },
  })

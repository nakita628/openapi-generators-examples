import { Elysia } from 'elysia'
import {
  ApiStatusMessageSchema,
  HealthCheckItemSchema,
  HealthCheckResponseSchema,
} from '../../components/schemas'
import { HelloModel } from './model'

export const hello = new Elysia()
  .model({
    ApiStatusMessage: ApiStatusMessageSchema,
    HealthCheckItem: HealthCheckItemSchema,
    HealthCheckResponse: HealthCheckResponseSchema,
  })
  .get('/hello', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthCheckResponse', 403: 'ApiStatusMessage', 405: 'ApiStatusMessage' },
    detail: {
      tags: ['Health Checking'],
      summary: 'Check the health of the Tyk Gateway.',
      description:
        'From v2.7.5 you can now rename the `/hello`  endpoint by using the `health_check_endpoint_name` option.',
      operationId: 'hello',
    },
  })

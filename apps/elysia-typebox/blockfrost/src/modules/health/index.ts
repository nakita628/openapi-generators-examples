import { Elysia } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia()
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: {
      200: HealthModel.getHealthResponse200,
      400: HealthModel.getHealthResponse400,
      403: HealthModel.getHealthResponse403,
      418: HealthModel.getHealthResponse418,
      429: HealthModel.getHealthResponse429,
      500: HealthModel.getHealthResponse500,
    },
    detail: {
      tags: ['Health'],
      summary: 'Backend health status',
      description:
        'Return backend status as a boolean. Your application should handle situations when backend for the given chain is unavailable.\n',
      operationId: 'getHealth',
    },
  })
  .get('/health/clock', () => { throw new Error('Not implemented') }, {
    response: {
      200: HealthModel.getHealthClockResponse200,
      400: HealthModel.getHealthClockResponse400,
      403: HealthModel.getHealthClockResponse403,
      418: HealthModel.getHealthClockResponse418,
      429: HealthModel.getHealthClockResponse429,
      500: HealthModel.getHealthClockResponse500,
    },
    detail: {
      tags: ['Health'],
      summary: 'Current backend time',
      description:
        'This endpoint provides the current UNIX time. Your application might\nuse this to verify if the client clock is not out of sync.\n',
      operationId: 'getHealthClock',
    },
  })

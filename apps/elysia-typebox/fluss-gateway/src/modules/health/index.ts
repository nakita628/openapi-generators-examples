import { Elysia } from 'elysia'
import {
  ErrorBodySchema,
  ErrorCodeSchema,
  ErrorEnvelopeSchema,
  HealthResponseSchema,
} from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({
    ErrorBody: ErrorBodySchema,
    ErrorCode: ErrorCodeSchema,
    ErrorEnvelope: ErrorEnvelopeSchema,
    HealthResponse: HealthResponseSchema,
  })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthResponse', 400: 'ErrorEnvelope', 405: 'ErrorEnvelope' },
    detail: {
      tags: ['health'],
      summary: 'Returns process liveness and uptime without a backend RPC.',
      operationId: 'getHealth',
    },
  })

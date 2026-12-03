import { Elysia } from 'elysia'
import {
  ErrorBodySchema,
  ErrorCodeSchema,
  ErrorEnvelopeSchema,
  ReadyResponseSchema,
} from '../../components/schemas'
import { ReadyModel } from './model'

export const ready = new Elysia()
  .model({
    ErrorBody: ErrorBodySchema,
    ErrorCode: ErrorCodeSchema,
    ErrorEnvelope: ErrorEnvelopeSchema,
    ReadyResponse: ReadyResponseSchema,
  })
  .get('/ready', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ReadyResponse',
      400: 'ErrorEnvelope',
      405: 'ErrorEnvelope',
      503: 'ErrorEnvelope',
    },
    detail: {
      tags: ['health'],
      summary: 'Readiness for load balancers and readiness probes.',
      description:
        '`/health` is liveness and stays 200 while the process answers, so a liveness probe never\nrestarts a draining process; this route reports acceptance instead. Readiness covers the process\nlifecycle only: Fluss cluster availability surfaces through request errors and metrics, not by\nunloading every gateway instance at once.',
      operationId: 'getReady',
    },
  })

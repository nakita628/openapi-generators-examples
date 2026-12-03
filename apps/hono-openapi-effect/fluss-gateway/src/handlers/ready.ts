import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorEnvelopeSchema, ReadyResponseSchema } from '../components'

export const readyHandler = new Hono().get(
  '/ready',
  describeRoute({
    description:
      '`/health` is liveness and stays 200 while the process answers, so a liveness probe never\nrestarts a draining process; this route reports acceptance instead. Readiness covers the process\nlifecycle only: Fluss cluster availability surfaces through request errors and metrics, not by\nunloading every gateway instance at once.',
    operationId: 'getReady',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ReadyResponseSchema)) },
        },
        description: 'The gateway accepts application traffic',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'This operation accepts no query parameters',
      },
      '405': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'Wrong method for this route',
      },
      '503': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorEnvelopeSchema)) },
        },
        description: 'The gateway is starting or shutting down',
      },
    },
    summary: 'Readiness for load balancers and readiness probes.',
    tags: ['health'],
  }),
  (c) => { throw new Error('Not implemented') },
)

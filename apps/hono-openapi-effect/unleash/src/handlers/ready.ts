import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ReadyCheckSchemaSchema } from '../components'

export const readyHandler = new Hono().get(
  '/ready',
  describeRoute({
    tags: ['Operational'],
    operationId: 'getReady',
    summary: 'Get instance readiness status',
    description:
      'This operation returns information about whether this Unleash instance is ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
    responses: {
      '200': {
        description: 'readyCheckSchema',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ReadyCheckSchemaSchema)),
          },
        },
      },
      '503': { description: 'This response has no body.' },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

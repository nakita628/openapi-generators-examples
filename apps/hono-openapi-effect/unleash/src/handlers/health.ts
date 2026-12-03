import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { HealthCheckSchemaSchema } from '../components'

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    tags: ['Operational'],
    operationId: 'getHealth',
    summary: 'Get instance operational status',
    description:
      'This operation returns information about whether this Unleash instance is healthy and ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
    responses: {
      '200': {
        description: 'healthCheckSchema',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HealthCheckSchemaSchema)),
          },
        },
      },
      '500': {
        description: 'healthCheckSchema',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HealthCheckSchemaSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

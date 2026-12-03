import { Elysia } from 'elysia'
import { HealthCheckSchemaSchema } from '../../components/schemas'
import { HealthModel } from './model'

export const health = new Elysia()
  .model({ HealthCheckSchema: HealthCheckSchemaSchema })
  .get('/health', () => { throw new Error('Not implemented') }, {
    response: { 200: 'HealthCheckSchema', 500: 'HealthCheckSchema' },
    detail: {
      tags: ['Operational'],
      summary: 'Get instance operational status',
      description:
        'This operation returns information about whether this Unleash instance is healthy and ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
      operationId: 'getHealth',
    },
  })

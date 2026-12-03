import { Elysia, t } from 'elysia'
import { ReadyCheckSchemaSchema } from '../../components/schemas'
import { ReadyModel } from './model'

export const ready = new Elysia()
  .model({ ReadyCheckSchema: ReadyCheckSchemaSchema })
  .get('/ready', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ReadyCheckSchema', 503: t.Void() },
    detail: {
      tags: ['Operational'],
      summary: 'Get instance readiness status',
      description:
        'This operation returns information about whether this Unleash instance is ready to serve requests or not. Typically used by your deployment orchestrator (e.g. Kubernetes, Docker Swarm, Mesos, et al.).',
      operationId: 'getReady',
    },
  })

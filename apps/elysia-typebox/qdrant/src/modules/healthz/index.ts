import { Elysia, t } from 'elysia'
import { HealthzModel } from './model'

export const healthz = new Elysia().get('/healthz', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), '4XX': t.Void() },
  detail: {
    tags: ['Service'],
    summary: 'Kubernetes healthz endpoint',
    description:
      'Liveness-style health check. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/livez`. Use it only to detect whether the process is up and responsive.',
    operationId: 'healthz',
  },
})

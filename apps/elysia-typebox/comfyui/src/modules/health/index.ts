import { Elysia, t } from 'elysia'
import { HealthModel } from './model'

export const health = new Elysia().get('/health', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), 503: t.Void() },
  detail: {
    tags: ['system'],
    summary: 'Health probe for Kubernetes readiness/liveness',
    description:
      'Returns `200 OK` if the database is reachable and dynamic config has\nloaded, otherwise `503 Service Unavailable`. Used by the GKE ingress\nfor health checks. Response body is plain text for probe simplicity.\n',
    operationId: 'getHealth',
  },
})

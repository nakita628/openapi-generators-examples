import { Elysia, t } from 'elysia'
import { LivezModel } from './model'

export const livez = new Elysia().get('/livez', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void(), '4XX': t.Void() },
  detail: {
    tags: ['Service'],
    summary: 'Kubernetes livez endpoint',
    description:
      'Kubernetes liveness probe. Returns 200 as soon as the HTTP API is serving requests. It does not inspect collections, shards or consensus state, and is identical to `/healthz`. A failure indicates the process is unresponsive and should be restarted.',
    operationId: 'livez',
  },
})

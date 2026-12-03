import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const livenessHandler = new Hono().get(
  '/liveness',
  describeRoute({
    description: 'Return liveness page',
    operationId: 'getLivenessPage',
    responses: { '200': { description: 'successful operation' } },
    summary: 'Liveness page',
    tags: ['patrowl-engine'],
  }),
  (c) => { throw new Error('Not implemented') },
)

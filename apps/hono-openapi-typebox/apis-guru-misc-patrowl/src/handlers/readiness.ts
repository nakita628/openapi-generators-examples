import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const readinessHandler = new Hono().get(
  '/readiness',
  describeRoute({
    description: 'Return liveness page',
    operationId: 'getReadinessPage',
    responses: { '200': { description: 'successful operation' } },
    summary: 'Readiness page',
    tags: ['patrowl-engine'],
  }),
  (c) => { throw new Error('Not implemented') },
)

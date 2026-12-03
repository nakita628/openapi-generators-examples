import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const authorizeHandler = new Hono().post(
  '/authorize',
  describeRoute({
    description: 'Handled by our API.',
    operationId: 'postAuthorize',
    responses: { '200': { description: 'authorize' } },
    tags: ['all'],
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const statusHandler = new Hono().get(
  '/status/',
  describeRoute({
    description:
      "A lightweight read-only endpoint for conveying NetBox's current operational status.",
    operationId: 'status_list',
    responses: { '200': { description: '' } },
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)

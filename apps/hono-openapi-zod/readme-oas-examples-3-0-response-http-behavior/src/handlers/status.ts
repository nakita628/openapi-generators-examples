import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const statusHandler = new Hono()
  .get(
    '/status/302',
    describeRoute({
      summary: 'Redirect',
      description: 'Returns a `302 Found` status',
      operationId: 'redirect',
      responses: { default: { description: 'successful response' } },
      security: [{ api_key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/204',
    describeRoute({
      summary: 'No content',
      description: 'Returns a `204 No Content` with no body',
      operationId: 'nocontent',
      responses: { default: { description: 'successful response' } },
      security: [{ api_key: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )

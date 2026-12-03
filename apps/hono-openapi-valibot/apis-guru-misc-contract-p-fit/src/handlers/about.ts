import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const aboutHandler = new Hono()
  .get(
    '/about/release_notes',
    describeRoute({
      operationId: 'get_release_notes',
      responses: { '200': { description: 'Success' } },
      tags: ['about'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/about/version',
    describeRoute({
      operationId: 'get_version',
      responses: { '200': { description: 'Success' } },
      tags: ['about'],
    }),
    (c) => { throw new Error('Not implemented') },
  )

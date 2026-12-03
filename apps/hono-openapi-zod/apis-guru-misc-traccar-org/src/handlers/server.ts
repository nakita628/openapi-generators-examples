import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ServerSchema } from '../components'

export const serverHandler = new Hono()
  .get(
    '/server',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'OK',
        },
      },
      summary: 'Fetch Server information',
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/server',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ServerSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update Server information',
      tags: ['Server'],
    }),
    validator('json', ServerSchema),
    (c) => { throw new Error('Not implemented') },
  )

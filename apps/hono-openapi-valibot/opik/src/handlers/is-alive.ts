import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const isAliveHandler = new Hono()
  .get(
    '/is-alive/ping',
    describeRoute({
      operationId: 'isAlive',
      responses: {
        default: { description: 'default response', content: { 'application/json': {} } },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/is-alive/ver',
    describeRoute({
      operationId: 'version',
      responses: {
        default: { description: 'default response', content: { 'application/json': {} } },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )

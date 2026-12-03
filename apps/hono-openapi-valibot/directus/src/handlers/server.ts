import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const serverHandler = new Hono()
  .get(
    '/server/info',
    describeRoute({
      summary: 'System Info',
      description: 'Perform a system status check and return the options.',
      operationId: 'serverInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.object({}) }))) },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/ping',
    describeRoute({
      summary: 'Ping',
      description: 'Ping, pong. Ping.. pong.',
      operationId: 'ping',
      responses: {
        '200': {
          content: {
            'application/text': {
              schema: resolver(
                v.pipe(v.pipe(v.string(), v.regex(/pong/)), v.metadata({ examples: ['pong'] })),
              ),
            },
          },
          description: 'Successful request',
        },
      },
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )

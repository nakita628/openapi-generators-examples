import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
import { ServerConfigSchema } from '../components'

export const configHandler = new Hono().get(
  '/config',
  describeRoute({
    tags: ['Miscellaneous'],
    description: 'returns general server config.',
    operationId: 'getServerConfig',
    responses: {
      '200': {
        description: 'A server config object',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ data: ServerConfigSchema }))),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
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
            schema: resolver(z.object({ data: ServerConfigSchema.exactOptional() })),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { UtcTimeResponseSchema } from '../components'

export const getUtcTimeHandler = new Hono().get(
  '/GetUtcTime',
  describeRoute({
    operationId: 'GetUtcTime',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(UtcTimeResponseSchema) },
          'application/json; profile="CamelCase"': { schema: resolver(UtcTimeResponseSchema) },
          'application/json; profile="PascalCase"': { schema: resolver(UtcTimeResponseSchema) },
        },
        description: 'Time returned.',
      },
    },
    summary: 'Gets the current UTC time.',
    tags: ['TimeSync'],
  }),
  (c) => { throw new Error('Not implemented') },
)

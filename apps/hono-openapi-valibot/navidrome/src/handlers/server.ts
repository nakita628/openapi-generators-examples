import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { ServerInfoSchema, InternalErrorResponse } from '../components'

export const serverHandler = new Hono().get(
  '/server',
  describeRoute({
    operationId: 'getServerInfo',
    tags: ['server'],
    security: [],
    summary: 'Describe the server',
    description:
      'Returns the public server description. No authentication required.\nCapability modules are listed by `GET /capabilities`.\n',
    responses: {
      '200': {
        description: 'Server description.',
        content: { 'application/json': { schema: resolver(ServerInfoSchema) } },
      },
      '500': InternalErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

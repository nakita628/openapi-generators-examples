import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServerInfoSchema)) },
        },
      },
      '500': InternalErrorResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

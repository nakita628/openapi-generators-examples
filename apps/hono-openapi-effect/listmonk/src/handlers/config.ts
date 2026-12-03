import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ data: Schema.optionalKey(ServerConfigSchema) }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

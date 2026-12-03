import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiResponseSchema } from '../components'

export const reloadconfigHandler = new Hono().get(
  '/reloadconfig',
  describeRoute({
    description: 'Reload the configuration file.',
    operationId: 'reloadConfigurationPage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
        },
        description: 'successful operation',
      },
    },
    summary: 'Configuration reloading page',
    tags: ['patrowl-engine'],
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ApiVersionSchema } from '../components'

export const versionHandler = new Hono().get(
  '/version',
  describeRoute({
    description: 'Retrieves API Specification version information',
    operationId: 'getApiVersion',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiVersionSchema)) },
        },
        description: 'Version of API',
      },
    },
    summary: 'API version',
    tags: ['API Information'],
  }),
  (c) => { throw new Error('Not implemented') },
)

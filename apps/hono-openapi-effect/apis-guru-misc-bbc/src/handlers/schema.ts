import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorModelSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema',
  describeRoute({
    description: 'Get Schema definition',
    operationId: 'getXSD',
    responses: {
      '200': { description: 'Metadata response' },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Get Schema definition',
    tags: ['schema'],
  }),
  (c) => { throw new Error('Not implemented') },
)

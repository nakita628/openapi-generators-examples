import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorModelSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Get API definition',
    operationId: 'getAPI',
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
    summary: 'Get API definition',
    tags: ['schema'],
  }),
  (c) => { throw new Error('Not implemented') },
)

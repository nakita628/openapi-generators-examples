import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ImplementationResponseSchema } from '../components'

export const implementationHandler = new Hono().get(
  '/implementation',
  describeRoute({
    description: 'Get the API implementation details.',
    operationId: 'api_implementation_read',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ImplementationResponseSchema)),
          },
        },
        description: 'API Implementation',
      },
    },
    tags: ['implementation'],
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { EndpointsSchema, DefaultErrorResponse } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Returns a list of root endpoints.',
    operationId: 'getAPIEndpoints',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(EndpointsSchema)) },
        },
        description: 'Success',
      },
      default: DefaultErrorResponse,
    },
    summary: 'Return list of root endpoints',
    tags: ['Discovery'],
  }),
  (c) => { throw new Error('Not implemented') },
)

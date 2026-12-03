import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { SchemaResponseSchema } from '../components'

export const schemaHandler = new Hono().get(
  '/schema',
  describeRoute({
    operationId: 'get_schema',
    summary: 'GET /schema',
    description: 'Get database schema',
    tags: ['schema'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(type(SchemaResponseSchema).array()),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

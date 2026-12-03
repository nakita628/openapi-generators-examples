import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json; charset=utf-8': { schema: resolver(v.array(SchemaResponseSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { StatusSchema } from '../components'

export const statusPhpHandler = new Hono().get(
  '/status.php',
  describeRoute({
    operationId: 'get-status',
    responses: {
      '200': {
        description: 'Status returned',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

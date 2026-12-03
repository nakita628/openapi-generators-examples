import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { StatusSchema } from '../components'

export const statusHandler = new Hono().get(
  '/status',
  describeRoute({
    summary: 'Get the status of the server',
    operationId: 'GetStatus',
    tags: ['Internal'],
    responses: {
      '200': {
        description: 'Successful response',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(StatusSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

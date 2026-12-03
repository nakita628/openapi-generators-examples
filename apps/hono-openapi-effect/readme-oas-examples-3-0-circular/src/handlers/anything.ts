import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorMessageSchema } from '../components'

export const anythingHandler = new Hono().get(
  '/anything',
  describeRoute({
    responses: {
      '200': { description: 'OK' },
      '404': {
        description: 'Not found',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorMessageSchema)) },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

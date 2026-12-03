import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

export const echoHandler = new Hono().options(
  '/echo',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(EmptySchema)) },
        },
        description: '200 response',
        headers: {
          'Access-Control-Allow-Headers': { schema: { type: 'string' } },
          'Access-Control-Allow-Methods': { schema: { type: 'string' } },
          'Access-Control-Allow-Origin': { schema: { type: 'string' } },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

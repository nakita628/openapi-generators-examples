import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StateSchema } from '../components'

export const jsonHandler = new Hono().get(
  '/json',
  describeRoute({
    summary: 'Get current status of all checks',
    responses: {
      '200': {
        description: 'Health status',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(StateSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)

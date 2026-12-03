import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const bearerHandler = new Hono().get(
  '/bearer',
  describeRoute({
    responses: {
      '200': { description: 'Sucessful authentication.' },
      '401': { description: 'Unsuccessful authentication.' },
    },
    summary: 'Prompts the user for authorization using bearer authentication.',
    tags: ['Auth'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)

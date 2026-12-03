import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const hiddenBasicAuthHandler = new Hono().get(
  '/hidden-basic-auth/:user/:passwd',
  describeRoute({
    responses: {
      '200': { description: 'Sucessful authentication.' },
      '404': { description: 'Unsuccessful authentication.' },
    },
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    tags: ['Auth'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, passwd: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)

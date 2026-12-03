import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { _404Response, _500Response } from '../components'

export const openapiHandler = new Hono().get(
  '/openapi/:version/_openapi',
  describeRoute({
    description: 'Get the OpenAPI spec for a specific API version',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
        description: 'The OpenAPI spec',
      },
      '404': _404Response,
      '500': _500Response,
    },
    security: [{ jwt: [] }],
    tags: ['OpenApi'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)

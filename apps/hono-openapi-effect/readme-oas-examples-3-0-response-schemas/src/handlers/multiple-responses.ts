import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const multipleResponsesHandler = new Hono().get(
  '/multiple-responses/object',
  describeRoute({
    summary: 'Object',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  hello: Schema.optionalKey(Schema.String),
                  there: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
      },
      '400': {
        description: 'A 400 error response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  obi: Schema.optionalKey(Schema.String),
                  wan: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)

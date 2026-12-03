import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ApiResponseSchema } from '../components'

export const servicesHandler = new Hono().get(
  '/services',
  describeRoute({
    description: 'Get the current latest news to user',
    operationId: 'getLatestNews',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Query the latest news',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        mobile: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literal(1))),
        funcs: Schema.Literal('getLatestNewsForChatGPT'),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

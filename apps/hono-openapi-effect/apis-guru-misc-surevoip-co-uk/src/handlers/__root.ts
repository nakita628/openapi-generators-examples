import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
              ),
            ),
          },
          'text/xml': {
            schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
          },
        },
        description: 'Return Status OK and/or resource list',
      },
    },
    summary: 'List global resources',
    tags: ['global'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        hypermedia: Schema.Literals(['yes', 'no']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('yes')),
        ),
        'content-type': Schema.Literals([
          'application/json',
          'text/html',
          'text/xml',
          'application/xml',
        ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json'))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

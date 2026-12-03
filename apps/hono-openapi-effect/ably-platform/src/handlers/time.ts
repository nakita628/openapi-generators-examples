import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponse } from '../components'

export const timeHandler = new Hono().get(
  '/time',
  describeRoute({
    security: [],
    summary: 'Get the service time',
    operationId: 'getTime',
    description: 'This returns the service time in milliseconds since the epoch.',
    tags: ['Stats'],
    responses: {
      '2XX': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
            ),
          },
          'application/x-msgpack': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
            ),
          },
          'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        format: Schema.optionalKey(Schema.Literals(['json', 'jsonp', 'msgpack', 'html'])),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ably-version': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

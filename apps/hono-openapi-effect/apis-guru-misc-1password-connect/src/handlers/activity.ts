import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { APIRequestSchema, ErrorResponseSchema } from '../components'

export const activityHandler = new Hono().get(
  '/activity',
  describeRoute({
    operationId: 'GetApiActivity',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(APIRequestSchema))),
          },
        },
        description: 'OK',
        headers: {
          'Content-Range': {
            description:
              'An decription of what part of the collection has been returned as well as the total size.',
            schema: { example: '1-50/1134', type: 'string' },
          },
        },
      },
      '401': {
        content: {
          'application/json': {
            example: { message: 'Invalid token signature', status: 401 },
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
          },
        },
        description: 'Invalid or missing token',
      },
    },
    security: [{ ConnectToken: [] }],
    summary: 'Retrieve a list of API Requests that have been made.',
    tags: ['Activity'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
          .annotate({ jsonSchemaExamples: [10] }),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
          .annotate({ jsonSchemaExamples: [50] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

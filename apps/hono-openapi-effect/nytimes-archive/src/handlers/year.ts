import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { DocSchema } from '../components'

export const yearHandler = new Hono().get(
  '/:year/:month.json',
  describeRoute({
    description:
      'The Archive API provides lists of NYT articles by month going back to 1851.  Simply pass in the year and month you want and it returns a JSON object with all articles for that month.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  response: Schema.optionalKey(
                    Schema.Struct({
                      docs: Schema.optionalKey(Schema.Array(DocSchema)),
                      meta: Schema.optionalKey(
                        Schema.Struct({
                          hits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'The docs requested.',
      },
    },
    summary: 'Archive API',
    tags: ['Archive'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1851),
            Schema.isLessThanOrEqualTo(2030),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(2016))),
        month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(12))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

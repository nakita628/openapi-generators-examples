import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const topfeedsHandler = new Hono().get(
  '/topfeeds/:tag/:mode',
  describeRoute({
    description: 'Returns a list of `article_ids` (length: 25) for the given `tag` and `mode`.\n',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  topfeeds: Schema.optionalKey(
                    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['b2076afc4930'] })),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Topfeeds',
    tags: ['Misc'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        tag: Schema.String.annotate({ jsonSchemaExamples: ['artificial-intelligence'] }),
        mode: Schema.String.annotate({ jsonSchemaExamples: ['new'] }),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [10] }),
        count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
          .annotate({ jsonSchemaExamples: [20] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { DocSchema } from '../components'

export const articlesearchJsonHandler = new Hono().get(
  '/articlesearch.json',
  describeRoute({
    description: 'Article Search requests use the following URI structure:\n',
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
        description: 'The docs requested by the article search.',
      },
    },
    summary: 'Article Search',
    tags: ['Stories'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.optionalKey(Schema.String),
        fq: Schema.optionalKey(Schema.String),
        begin_date: Schema.optionalKey(Schema.String),
        end_date: Schema.optionalKey(Schema.String),
        sort: Schema.optionalKey(Schema.Literals(['newest', 'oldest'])),
        fl: Schema.optionalKey(Schema.String),
        hl: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(10))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        facet_field: Schema.optionalKey(Schema.String),
        facet_filter: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

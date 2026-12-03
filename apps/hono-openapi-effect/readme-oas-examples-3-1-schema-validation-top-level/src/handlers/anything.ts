import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const anythingHandler = new Hono().get(
  '/anything/numbers',
  describeRoute({
    summary: 'Number validation',
    description:
      'This operation has a top-level `jsonSchemaDialect` set to abide by [JSON Schema Draft 04](https://json-schema.org/specification-links.html#draft-4).',
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'id-exclusive-required': Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
          .annotate({ jsonSchemaExamples: [14] }),
        'id-exclusive-required-schema-v4': Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isGreaterThan(10), Schema.isLessThan(20), Schema.isMultipleOf(2))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(12)))
          .annotate({ jsonSchemaExamples: [14] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

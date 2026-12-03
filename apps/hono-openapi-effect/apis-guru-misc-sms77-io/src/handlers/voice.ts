import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const voiceHandler = new Hono().post(
  '/voice',
  describeRoute({
    operationId: 'Voice',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.String.annotate({ jsonSchemaExamples: ['100\n123456789\n0\n'] }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['voice'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        to: Schema.String,
        text: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ),
        xml: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 0]))),
        ),
        from: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

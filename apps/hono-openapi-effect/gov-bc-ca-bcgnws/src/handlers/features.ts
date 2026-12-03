import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const featuresHandler = new Hono().get(
  '/features/:featureId',
  describeRoute({
    description: 'Get information about the geographical feature with the specified featureId.',
    responses: {
      '200': {
        description: 'Information about the feature with the specified featureId (XML format only)',
      },
      '404': { description: "The feature with the given featureId doesn't exist" },
    },
    summary: 'Get a feature by its featureId',
    tags: ['feature'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        featureId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const chartHandler = new Hono()
  .get(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided parameters.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/svg+xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'image/webp': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (GET)',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chart: Schema.optionalKey(Schema.String),
          width: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          height: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          format: Schema.optionalKey(Schema.String),
          backgroundColor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chart',
    describeRoute({
      description: 'Generate a chart based on the provided configuration in the request body.',
      responses: {
        '200': {
          content: {
            'image/jpeg': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
            'image/svg+xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
            'image/webp': { schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))) },
          },
          description: 'A generated chart image.',
        },
      },
      summary: 'Generate a chart (POST)',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backgroundColor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The background color of the chart.' }),
          ),
          chart: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'The chart configuration in JSON format.' }),
          ),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
            }),
          ),
          height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The height of the chart in pixels.',
            }),
          ),
          width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The width of the chart in pixels.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

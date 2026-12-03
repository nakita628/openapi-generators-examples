import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const jb2008Handler = new Hono().get(
  '/jb2008',
  describeRoute({
    description: 'under given conditions.\n',
    operationId: 'app.api.endpoints.JB2008.sample_atmosphere',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              at_alt_temp: { units: 'K', value: 667.005615234375 },
              exospheric_temp: { units: 'K', value: 666.522705078125 },
              total_mass_density: { units: 'kg/m3', value: 5.201439105817496e-12 },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  at_alt_temp: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  exospheric_temp: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  total_mass_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Successful atmospheric density calculation',
      },
    },
    summary: 'Compute atmospheric density and temperatures\n',
    tags: ['jb2008'],
  }),
  validator(
    'query',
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [2020] }),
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
          .check(Schema.isInt())
          .annotate({ jsonSchemaExamples: [5] }),
        day: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [23] }),
        altitude: Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [300] }),
        geodetic_latitude: Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [42] }),
        geodetic_longitude: Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [42] }),
        utc: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [2] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

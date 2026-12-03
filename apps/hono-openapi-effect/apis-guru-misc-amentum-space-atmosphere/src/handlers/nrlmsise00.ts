import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const nrlmsise00Handler = new Hono().get(
  '/nrlmsise00',
  describeRoute({
    description: 'at specified conditions.\n',
    operationId: 'app.api.endpoints.NRLMSISE00.sample_atmosphere',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              Ar_density: { units: '/m3', value: 345221344 },
              H_density: { units: '/m3', value: 846266302464 },
              He_density: { units: '/m3', value: 14137357762560 },
              N2_density: { units: '/m3', value: 7370196910080 },
              N_density: { units: '/m3', value: 424038367232 },
              O2_density: { units: '/m3', value: 285386670080 },
              O_density: { units: '/m3', value: 160525593870336 },
              anomalous_O_density: { units: '/m3', value: 2940371.25 },
              ap: { value: 3 },
              at_alt_temp: { units: 'K', value: 590.3972778320312 },
              exospheric_temp: { units: 'K', value: 590.4319458007812 },
              f107: { units: 'sfu', value: 70 },
              f107a: { units: 'sfu', value: 69.35802469135803 },
              total_mass_density: { units: 'kg/m3', value: 4.7264410267533474e-12 },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  Ar_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  H_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  He_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  N2_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  N_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  O2_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  O_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  anomalous_O_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  ap: Schema.optionalKey(
                    Schema.Struct({ value: Schema.optionalKey(Schema.Number) }),
                  ),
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
                  f107: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }),
                  ),
                  f107a: Schema.optionalKey(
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
    summary: 'Compute atmospheric composition, density, and temperatures\n',
    tags: ['nrlmsise00'],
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
        f107a: Schema.optionalKey(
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
            .annotate({ jsonSchemaExamples: [120] }),
        ),
        f107: Schema.optionalKey(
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
            .annotate({ jsonSchemaExamples: [120] }),
        ),
        ap: Schema.optionalKey(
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
            .annotate({ jsonSchemaExamples: [30] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

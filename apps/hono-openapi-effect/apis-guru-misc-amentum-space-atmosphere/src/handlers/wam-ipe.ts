import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const wamIpeHandler = new Hono().get(
  '/wam-ipe',
  describeRoute({
    description:
      'at a given position and time on 42-48 hour forecast horizon (10 minute resolution). NOTE: latitudes outside the interval (-90,90) are clipped to the endpoints; longitudes outside (0,360) are wrapped.   \n',
    operationId: 'app.api_wfs.endpoints.WFS.get_values',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  N2_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({ description: 'Molecular nitrogen density in (/m3).\n' }),
                  ),
                  O2_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({ description: 'Moleculary oxygen density in (/m3).\n' }),
                  ),
                  O_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({ description: 'Oxygen atomic density in (/m3).\n' }),
                  ),
                  eastward_wind_neutral: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({
                      description: 'Easterly component of neutral wind velocity in (m/s).\n',
                    }),
                  ),
                  northward_wind_neutral: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({
                      description: 'Northerly component of neutral wind velocity in (m/s).\n',
                    }),
                  ),
                  point: Schema.optionalKey(
                    Schema.Struct({
                      altitude: Schema.optionalKey(Schema.Number),
                      latitude: Schema.optionalKey(Schema.Number),
                      longitude: Schema.optionalKey(Schema.Number),
                    }).annotate({ description: 'The given point in the request.' }),
                  ),
                  temp_neutral: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({ description: 'Temperature of the atmosphere in (K).\n' }),
                  ),
                  total_mass_density: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({ description: 'Total mass density (kg/m3).\n' }),
                  ),
                  upward_wind_neutral: Schema.optionalKey(
                    Schema.Struct({
                      units: Schema.optionalKey(Schema.String),
                      value: Schema.optionalKey(Schema.Number),
                    }).annotate({
                      description: 'Upward component of neutral wind velocity in (m/s).\n',
                    }),
                  ),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      N2_density: { units: '/m3', value: 1.8508440362185578e25 },
                      O2_density: { units: '/m3', value: 5.005040353829904e24 },
                      O_density: { units: '/m3', value: 4279507561218048 },
                      eastward_wind_neutral: { units: 'm/s', value: 0.15444904565811157 },
                      northward_wind_neutral: { units: 'm/s', value: -9.831161499023438 },
                      point: { altitude: 327.6, latitude: 30, longitude: 348 },
                      temp_neutral: { units: 'K', value: 296.2078 },
                      total_mass_density: { units: 'kg/m3', value: 4.124548465486878e-11 },
                      upward_wind_neutral: { units: 'm/s', value: -0.00033221824560314417 },
                    },
                  ],
                }),
              ),
            ),
          },
        },
        description: 'Successful wam-ipe calculation',
      },
    },
    summary: 'Forecast winds, ion and molecular densities, and temperatures in the atmosphere\n',
    tags: ['wam-ipe'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        latitude: Schema.String.check(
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
        longitude: Schema.String.check(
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
        hour: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [15] }),
        minute: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [10] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

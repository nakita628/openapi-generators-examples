import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const APParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [30] })
export const AltitudeParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [300] })
export const DayParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [23] })
export const F107ParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [120] })
export const F107AParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [120] })
export const GeodeticLatitudeParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [42] })
export const GeodeticLongitudeParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [42] })
export const HourParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [15] })
export const LatitudeParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [42] })
export const LongitudeParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [42] })
export const MinuteParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [10] })
export const MonthParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [5] })
export const UTCParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [2] })
export const YearParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .annotate({ jsonSchemaExamples: [2020] })

export const getJb2008Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
})

export const getNrlmsise00Handler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
      ap: Schema.optionalKey(Schema.Struct({ value: Schema.optionalKey(Schema.Number) })),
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
})

export const getWamIpeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
        }).annotate({ description: 'Easterly component of neutral wind velocity in (m/s).\n' }),
      ),
      northward_wind_neutral: Schema.optionalKey(
        Schema.Struct({
          units: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Number),
        }).annotate({ description: 'Northerly component of neutral wind velocity in (m/s).\n' }),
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
        }).annotate({ description: 'Upward component of neutral wind velocity in (m/s).\n' }),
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
})

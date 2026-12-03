import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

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
  .annotate({ jsonSchemaExamples: [10] })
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
  .annotate({ jsonSchemaExamples: [80] })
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
  .annotate({ jsonSchemaExamples: [100] })
export const YearParamsSchema = Schema.String.check(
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
  .annotate({ jsonSchemaExamples: [2020.5] })

export const getMagneticFieldHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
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
        .annotate({ jsonSchemaExamples: [10] }),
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
        .annotate({ jsonSchemaExamples: [80] }),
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
        .annotate({ jsonSchemaExamples: [100] }),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .annotate({ jsonSchemaExamples: [2020.5] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      declination: Schema.optionalKey(
        Schema.Struct({
          units: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Number),
        }).annotate({
          description:
            'The angle in the horizontal plane between magnetic north and true north. Declination is positive when magnetic north is east of true north.\n',
        }),
      ),
      grid_variation: Schema.optionalKey(
        Schema.Struct({
          units: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Number),
        }).annotate({
          description:
            'Referenced to grid north, referenced to 0 deg meridian of a polar stereographic projection.  Only defined for latitudes greater than 55 degrees and less than -55 degrees (arctic and antarctic).\n',
        }),
      ),
      inclination: Schema.optionalKey(
        Schema.Struct({
          units: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Number),
        }).annotate({
          description:
            "Also known as 'dip', is the angle made between the horizontal plane and the magnetic field vector at some position. Positive inclination corresponds to a downward pointing. \n",
        }),
      ),
      total_intensity: Schema.optionalKey(
        Schema.Struct({
          units: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Number),
        }).annotate({ description: 'Total magnetic field intensity in nano Teslas.\n' }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          declination: { units: 'Deg', value: 34.144142150878906 },
          grid_variation: { units: -65.8558578491211, value: 'Deg' },
          inclination: { units: 'Deg', value: 87.98262786865234 },
          total_intensity: { units: 'nT', value: 58421.87109375 },
        },
      ],
    }),
  ),
})

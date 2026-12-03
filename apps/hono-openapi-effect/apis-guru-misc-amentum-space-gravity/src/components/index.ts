import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AnomalySchema = Schema.Struct({
  eta: Schema.optionalKey(
    Schema.Struct({
      units: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Eta (arcsec) - easterly component of deflection of vertical.' }),
  ),
  gravity_anomaly: Schema.optionalKey(
    Schema.Struct({
      units: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Gravity anomaly (mGal)\n' }),
  ),
  xi: Schema.optionalKey(
    Schema.Struct({
      units: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Xi (arcsec) - northerly component of deflection of vertical.\n' }),
  ),
}).annotate({ identifier: 'Anomaly' })

export type Anomaly = Schema.Schema.Type<typeof AnomalySchema>

export const HeightSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Struct({
      units: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Geoid height (m)\n' }),
  ),
}).annotate({ identifier: 'Height' })

export type Height = Schema.Schema.Type<typeof HeightSchema>

export const LatitudeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .annotate({ jsonSchemaExamples: [-45] }),
  ),
)
export const LongitudeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .annotate({ jsonSchemaExamples: [45] }),
  ),
)

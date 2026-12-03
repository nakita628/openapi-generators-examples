import { Schema } from 'effect'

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
})

export type AnomalySchema = Schema.Schema.Type<typeof AnomalySchema>

export const HeightSchema = Schema.Struct({
  height: Schema.optionalKey(
    Schema.Struct({
      units: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Geoid height (m)\n' }),
  ),
})

export type HeightSchema = Schema.Schema.Type<typeof HeightSchema>

import { Type, Codec, type Static } from 'typebox'

export const AnomalySchema = Type.Object({
  eta: Type.Optional(
    Type.Object(
      { units: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) },
      { description: 'Eta (arcsec) - easterly component of deflection of vertical.' },
    ),
  ),
  gravity_anomaly: Type.Optional(
    Type.Object(
      { units: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) },
      { description: 'Gravity anomaly (mGal)\n' },
    ),
  ),
  xi: Type.Optional(
    Type.Object(
      { units: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) },
      { description: 'Xi (arcsec) - northerly component of deflection of vertical.\n' },
    ),
  ),
})

export type Anomaly = Static<typeof AnomalySchema>

export const HeightSchema = Type.Object({
  height: Type.Optional(
    Type.Object(
      { units: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) },
      { description: 'Geoid height (m)\n' },
    ),
  ),
})

export type Height = Static<typeof HeightSchema>

export const LatitudeParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
    (value) => Number.isFinite(Number(value)),
    () => 'must be a finite number',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))
export const LongitudeParamsSchema = Codec(
  Type.Refine(
    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
    (value) => Number.isFinite(Number(value)),
    () => 'must be a finite number',
  ),
)
  .Decode((value) => Number(value))
  .Encode((value) => String(value))

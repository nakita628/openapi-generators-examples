import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AnomalySchema = Type.Object(
  {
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
  },
  { ref: 'Anomaly' },
)

export type Anomaly = Static<typeof AnomalySchema>

export const HeightSchema = Type.Object(
  {
    height: Type.Optional(
      Type.Object(
        { units: Type.Optional(Type.String()), value: Type.Optional(Type.Number()) },
        { description: 'Geoid height (m)\n' },
      ),
    ),
  },
  { ref: 'Height' },
)

export type Height = Static<typeof HeightSchema>

export const LatitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LongitudeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)

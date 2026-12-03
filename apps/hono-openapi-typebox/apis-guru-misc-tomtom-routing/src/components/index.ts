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

export const CalculateReachableRangePostDataParametersSchema = Type.Object(
  {
    allowVignette: Type.Optional(Type.Array(Type.String())),
    avoidAreas: Type.Optional(
      Type.Object({
        rectangles: Type.Optional(
          Type.Array(
            Type.Object({
              northEastCorner: Type.Optional(
                Type.Object({
                  latitude: Type.Optional(Type.String()),
                  longitude: Type.Optional(Type.String()),
                }),
              ),
              southWestCorner: Type.Optional(
                Type.Object({
                  latitude: Type.Optional(Type.String()),
                  longitude: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    avoidVignette: Type.Optional(Type.Array(Type.String())),
  },
  {
    ref: 'calculateReachableRangePostDataParameters',
    examples: [
      {
        avoidAreas: {
          rectangles: [
            {
              northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
              southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
            },
          ],
        },
        avoidVignette: ['AUS', 'CHE'],
        supportingPoints: [
          { latitude: 52.5093, longitude: 13.42936 },
          { latitude: 52.50844, longitude: 13.42859 },
        ],
      },
    ],
  },
)

export type CalculateReachableRangePostDataParameters = Static<
  typeof CalculateReachableRangePostDataParametersSchema
>

export const CalculateRoutePostDataParametersSchema = Type.Object(
  {
    allowVignette: Type.Optional(Type.Array(Type.String())),
    avoidAreas: Type.Optional(
      Type.Object({
        rectangles: Type.Optional(
          Type.Array(
            Type.Object({
              northEastCorner: Type.Optional(
                Type.Object({
                  latitude: Type.Optional(Type.String()),
                  longitude: Type.Optional(Type.String()),
                }),
              ),
              southWestCorner: Type.Optional(
                Type.Object({
                  latitude: Type.Optional(Type.String()),
                  longitude: Type.Optional(Type.String()),
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    avoidVignette: Type.Optional(Type.Array(Type.String())),
    supportingPoints: Type.Optional(
      Type.Array(
        Type.Object({
          latitude: Type.Optional(Type.String()),
          longitude: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  {
    ref: 'calculateRoutePostDataParameters',
    examples: [
      {
        avoidAreas: {
          rectangles: [
            {
              northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
              southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
            },
          ],
        },
        avoidVignette: ['AUS', 'CHE'],
        supportingPoints: [
          { latitude: 52.5093, longitude: 13.42936 },
          { latitude: 52.50844, longitude: 13.42859 },
        ],
      },
    ],
  },
)

export type CalculateRoutePostDataParameters = Static<typeof CalculateRoutePostDataParametersSchema>

export const AccelerationEfficiencyParamsSchema = resolver(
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
export const AlternativeTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('anyRoute'), Type.Literal('betterRoute')], { default: 'anyRoute' }),
    ),
  ),
)
export const ArriveAtParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuxiliaryPowerInLitersPerHourParamsSchema = resolver(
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
export const AuxiliaryPowerInkWParamsSchema = resolver(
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
export const AvoidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AvoidInCalculateReachableRangeParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const CallbackParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'callback' }))),
)
export const ComputeBestOrderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const ComputeTravelTimeForParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Union([Type.Literal('none'), Type.Literal('all')], { default: 'none' })),
  ),
)
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' })),
)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' })),
)
export const ContentTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('xml'), Type.Literal('json'), Type.Literal('jsonp')], {
        default: 'xml',
      }),
    ),
  ),
)
export const CurrentChargeInkWhParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CurrentFuelInLitersParamsSchema = resolver(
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
export const DecelerationEfficiencyParamsSchema = resolver(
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
export const DepartAtParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'now' }))),
)
export const DownhillEfficiencyParamsSchema = resolver(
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
export const EnergyBudgetInkWhParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FuelBudgetInLitersParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = resolver(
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
export const HillinessParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
        default: 'normal',
      }),
    ),
  ),
)
export const InstructionsTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('coded'), Type.Literal('text'), Type.Literal('tagged')]),
  ),
)
export const LanguageParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'en-GB' }))),
)
export const LocationsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MaxAlternativesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 0,
            () => 'must be >= 0',
          ),
          (value) => Number(value) <= 5,
          () => 'must be <= 5',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const MaxChargeInkWhParamsSchema = resolver(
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
export const MinDeviationDistanceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const MinDeviationTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const OriginParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ReportParamsSchema = resolver(toStandardSchemaV1(Type.Literal('effectiveSettings')))
export const RouteRepresentationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('polyline'), Type.Literal('none')], { default: 'polyline' }),
    ),
  ),
)
export const RouteTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('fastest'),
          Type.Literal('shortest'),
          Type.Literal('eco'),
          Type.Literal('thrilling'),
        ],
        { default: 'fastest' },
      ),
    ),
  ),
)
export const SectionTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'travelMode' }))),
)
export const TimeBudgetInSecParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TrafficParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const TravelModeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('car'),
          Type.Literal('truck'),
          Type.Literal('taxi'),
          Type.Literal('bus'),
          Type.Literal('van'),
          Type.Literal('motorcycle'),
          Type.Literal('bicycle'),
          Type.Literal('pedestrian'),
        ],
        { default: 'car' },
      ),
    ),
  ),
)
export const UphillEfficiencyParamsSchema = resolver(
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
export const VehicleAxleWeightParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const VehicleCommercialParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const VehicleEngineTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('combustion'), Type.Literal('electric')], { default: 'combustion' }),
    ),
  ),
)
export const VehicleHeadingParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 359,
        () => 'must be <= 359',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const VehicleHeightParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const VehicleLengthParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const VehicleLoadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VehicleMaxSpeedParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const VehicleWeightParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const VehicleWidthParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const VersionNumberParamsSchema = resolver(toStandardSchemaV1(Type.Literal(1)))
export const WindingnessParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union([Type.Literal('low'), Type.Literal('normal'), Type.Literal('high')], {
        default: 'normal',
      }),
    ),
  ),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'key', type: 'apiKey' }

export const _403Response = {
  description:
    'Permission, capacity, or authentication issues:\n  - Forbidden\n  - Not authorized\n  - Account inactive\n  - Account over queries per second limit\n  - Account over rate limit\n  - Rate limit exceeded',
}
export const _404Response = {
  description:
    'Not Found: the requested resource could not be found, but it may be available again in the future.',
}
export const _405Response = {
  description: 'Method Not Allowed: the client used a HTTP method other than GET or POST.',
}
export const _408Response = { description: 'Request timeout.' }
export const _414Response = { description: 'Requested uri is too long.' }
export const _500Response = {
  description: 'An error occurred while processing the request. Please try again later.',
}
export const _502Response = { description: 'Internal network connectivity issue.' }
export const _503Response = { description: 'Service currently unavailable.' }
export const _504Response = {
  description:
    'Internal network connectivity issue or a request that has taken too long to complete.',
}
export const _596Response = { description: 'Service not found.' }

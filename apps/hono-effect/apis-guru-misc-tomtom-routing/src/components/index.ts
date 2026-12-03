import { Effect, Schema, SchemaTransformation } from 'effect'

export const CalculateReachableRangePostDataParametersSchema = Schema.Struct({
  allowVignette: Schema.optionalKey(Schema.Array(Schema.String)),
  avoidAreas: Schema.optionalKey(
    Schema.Struct({
      rectangles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            northEastCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
            southWestCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  avoidVignette: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CalculateReachableRangePostDataParameters = Schema.Schema.Type<
  typeof CalculateReachableRangePostDataParametersSchema
>

export const CalculateRoutePostDataParametersSchema = Schema.Struct({
  allowVignette: Schema.optionalKey(Schema.Array(Schema.String)),
  avoidAreas: Schema.optionalKey(
    Schema.Struct({
      rectangles: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            northEastCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
            southWestCorner: Schema.optionalKey(
              Schema.Struct({
                latitude: Schema.optionalKey(Schema.String),
                longitude: Schema.optionalKey(Schema.String),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  avoidVignette: Schema.optionalKey(Schema.Array(Schema.String)),
  supportingPoints: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        latitude: Schema.optionalKey(Schema.String),
        longitude: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
}).annotate({
  jsonSchemaExamples: [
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
})

export type CalculateRoutePostDataParameters = Schema.Schema.Type<
  typeof CalculateRoutePostDataParametersSchema
>

export const AccelerationEfficiencyParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const AlternativeTypeParamsSchema = Schema.Literals(['anyRoute', 'betterRoute']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('anyRoute')),
)
export const ArriveAtParamsSchema = Schema.String
export const AuxiliaryPowerInLitersPerHourParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const AuxiliaryPowerInkWParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const AvoidParamsSchema = Schema.String
export const AvoidInCalculateReachableRangeParamsSchema = Schema.String
export const CallbackParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('callback')),
)
export const ComputeBestOrderParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const ComputeTravelTimeForParamsSchema = Schema.Literals(['none', 'all']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('none')),
)
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = Schema.String.check(
  Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/),
)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = Schema.String.check(
  Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/),
)
export const ContentTypeParamsSchema = Schema.Literals(['xml', 'json', 'jsonp']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('xml')),
)
export const CurrentChargeInkWhParamsSchema = Schema.String.check(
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
  .check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
  )
export const CurrentFuelInLitersParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const DecelerationEfficiencyParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const DepartAtParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('now')),
)
export const DownhillEfficiencyParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const EnergyBudgetInkWhParamsSchema = Schema.String.check(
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
  .check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
  )
export const FuelBudgetInLitersParamsSchema = Schema.String.check(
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
  .check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
  )
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const HillinessParamsSchema = Schema.Literals(['low', 'normal', 'high']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('normal')),
)
export const InstructionsTypeParamsSchema = Schema.Literals(['coded', 'text', 'tagged'])
export const LanguageParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('en-GB')),
)
export const LocationsParamsSchema = Schema.String
export const MaxAlternativesParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const MaxChargeInkWhParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const MinDeviationDistanceParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const MinDeviationTimeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const OriginParamsSchema = Schema.String
export const ReportParamsSchema = Schema.Literal('effectiveSettings')
export const RouteRepresentationParamsSchema = Schema.Literals(['polyline', 'none']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('polyline')),
)
export const RouteTypeParamsSchema = Schema.Literals([
  'fastest',
  'shortest',
  'eco',
  'thrilling',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('fastest')))
export const SectionTypeParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('travelMode')),
)
export const TimeBudgetInSecParamsSchema = Schema.String.check(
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
  .check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    Schema.isGreaterThanOrEqualTo(0),
  )
export const TrafficParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const TravelModeParamsSchema = Schema.Literals([
  'car',
  'truck',
  'taxi',
  'bus',
  'van',
  'motorcycle',
  'bicycle',
  'pedestrian',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('car')))
export const UphillEfficiencyParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
export const VehicleAxleWeightParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const VehicleCommercialParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const VehicleEngineTypeParamsSchema = Schema.Literals(['combustion', 'electric']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('combustion')),
)
export const VehicleHeadingParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(359))
export const VehicleHeightParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const VehicleLengthParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const VehicleLoadTypeParamsSchema = Schema.String
export const VehicleMaxSpeedParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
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
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const VehicleWeightParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const VehicleWidthParamsSchema = Schema.String.check(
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
  .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const VersionNumberParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.decodeTo(Schema.Literal(1)))
export const WindingnessParamsSchema = Schema.Literals(['low', 'normal', 'high']).pipe(
  Schema.withDecodingDefaultType(Effect.succeed('normal')),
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

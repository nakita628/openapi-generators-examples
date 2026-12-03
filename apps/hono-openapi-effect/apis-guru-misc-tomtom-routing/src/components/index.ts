import { resolver } from 'hono-openapi'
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
})
  .annotate({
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
  .annotate({ identifier: 'calculateReachableRangePostDataParameters' })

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
})
  .annotate({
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
  .annotate({ identifier: 'calculateRoutePostDataParameters' })

export type CalculateRoutePostDataParameters = Schema.Schema.Type<
  typeof CalculateRoutePostDataParametersSchema
>

export const AccelerationEfficiencyParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const AlternativeTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['anyRoute', 'betterRoute']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('anyRoute')),
    ),
  ),
)
export const ArriveAtParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AuxiliaryPowerInLitersPerHourParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const AuxiliaryPowerInkWParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const AvoidParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AvoidInCalculateReachableRangeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const CallbackParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('callback'))),
  ),
)
export const ComputeBestOrderParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const ComputeTravelTimeForParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['none', 'all']).pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
  ),
)
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/))),
)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isPattern(/^((\d+\.?\d*,\d+\.?\d*):?)+$/))),
)
export const ContentTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['xml', 'json', 'jsonp']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('xml')),
    ),
  ),
)
export const CurrentChargeInkWhParamsSchema = resolver(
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
      .check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
      ),
  ),
)
export const CurrentFuelInLitersParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const DecelerationEfficiencyParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const DepartAtParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('now'))),
  ),
)
export const DownhillEfficiencyParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const EnergyBudgetInkWhParamsSchema = resolver(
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
      .check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
      ),
  ),
)
export const FuelBudgetInLitersParamsSchema = resolver(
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
      .check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
      ),
  ),
)
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const HillinessParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['low', 'normal', 'high']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('normal')),
    ),
  ),
)
export const InstructionsTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['coded', 'text', 'tagged'])),
)
export const LanguageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-GB'))),
  ),
)
export const LocationsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MaxAlternativesParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const MaxChargeInkWhParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const MinDeviationDistanceParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const MinDeviationTimeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const OriginParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ReportParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('effectiveSettings')),
)
export const RouteRepresentationParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['polyline', 'none']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('polyline')),
    ),
  ),
)
export const RouteTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['fastest', 'shortest', 'eco', 'thrilling']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('fastest')),
    ),
  ),
)
export const SectionTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('travelMode'))),
  ),
)
export const TimeBudgetInSecParamsSchema = resolver(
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
      .check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        Schema.isGreaterThanOrEqualTo(0),
      ),
  ),
)
export const TrafficParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
  ),
)
export const TravelModeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'car',
      'truck',
      'taxi',
      'bus',
      'van',
      'motorcycle',
      'bicycle',
      'pedestrian',
    ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('car'))),
  ),
)
export const UphillEfficiencyParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 })),
  ),
)
export const VehicleAxleWeightParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const VehicleCommercialParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
  ),
)
export const VehicleEngineTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['combustion', 'electric']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('combustion')),
    ),
  ),
)
export const VehicleHeadingParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(359)),
  ),
)
export const VehicleHeightParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const VehicleLengthParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const VehicleLoadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const VehicleMaxSpeedParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const VehicleWeightParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const VehicleWidthParamsSchema = resolver(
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
      .check(Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }))
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
  ),
)
export const VersionNumberParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .pipe(Schema.decodeTo(Schema.Literal(1))),
  ),
)
export const WindingnessParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals(['low', 'normal', 'high']).pipe(
      Schema.withDecodingDefaultType(Effect.succeed('normal')),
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

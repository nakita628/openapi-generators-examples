import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CalculateReachableRangePostDataParametersSchema = z
  .object({
    allowVignette: z.array(z.string()).exactOptional(),
    avoidAreas: z
      .object({
        rectangles: z
          .array(
            z.object({
              northEastCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
              southWestCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    avoidVignette: z.array(z.string()).exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'calculateReachableRangePostDataParameters' })

export type CalculateReachableRangePostDataParameters = z.infer<
  typeof CalculateReachableRangePostDataParametersSchema
>

export const CalculateRoutePostDataParametersSchema = z
  .object({
    allowVignette: z.array(z.string()).exactOptional(),
    avoidAreas: z
      .object({
        rectangles: z
          .array(
            z.object({
              northEastCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
              southWestCorner: z
                .object({
                  latitude: z.string().exactOptional(),
                  longitude: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    avoidVignette: z.array(z.string()).exactOptional(),
    supportingPoints: z
      .array(
        z.object({ latitude: z.string().exactOptional(), longitude: z.string().exactOptional() }),
      )
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'calculateRoutePostDataParameters' })

export type CalculateRoutePostDataParameters = z.infer<
  typeof CalculateRoutePostDataParametersSchema
>

export const AccelerationEfficiencyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const AlternativeTypeParamsSchema = resolver(
  z.enum(['anyRoute', 'betterRoute']).default('anyRoute'),
)
export const ArriveAtParamsSchema = resolver(z.string())
export const AuxiliaryPowerInLitersPerHourParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const AuxiliaryPowerInkWParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const AvoidParamsSchema = resolver(z.string())
export const AvoidInCalculateReachableRangeParamsSchema = resolver(z.string())
export const CallbackParamsSchema = resolver(z.string().default('callback'))
export const ComputeBestOrderParamsSchema = resolver(z.stringbool().default(false))
export const ComputeTravelTimeForParamsSchema = resolver(z.enum(['none', 'all']).default('none'))
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = resolver(
  z.string().regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/),
)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = resolver(
  z.string().regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/),
)
export const ContentTypeParamsSchema = resolver(z.enum(['xml', 'json', 'jsonp']).default('xml'))
export const CurrentChargeInkWhParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32().min(0),
  ),
)
export const CurrentFuelInLitersParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const DecelerationEfficiencyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const DepartAtParamsSchema = resolver(z.string().default('now'))
export const DownhillEfficiencyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const EnergyBudgetInkWhParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32().min(0),
  ),
)
export const FuelBudgetInLitersParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32().min(0),
  ),
)
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const HillinessParamsSchema = resolver(z.enum(['low', 'normal', 'high']).default('normal'))
export const InstructionsTypeParamsSchema = resolver(z.enum(['coded', 'text', 'tagged']))
export const LanguageParamsSchema = resolver(z.string().default('en-GB'))
export const LocationsParamsSchema = resolver(z.string())
export const MaxAlternativesParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(5),
    )
    .default(0),
)
export const MaxChargeInkWhParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const MinDeviationDistanceParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0),
)
export const MinDeviationTimeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0),
)
export const OriginParamsSchema = resolver(z.string())
export const ReportParamsSchema = resolver(z.literal('effectiveSettings'))
export const RouteRepresentationParamsSchema = resolver(
  z.enum(['polyline', 'none']).default('polyline'),
)
export const RouteTypeParamsSchema = resolver(
  z.enum(['fastest', 'shortest', 'eco', 'thrilling']).default('fastest'),
)
export const SectionTypeParamsSchema = resolver(z.string().default('travelMode'))
export const TimeBudgetInSecParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32().min(0),
  ),
)
export const TrafficParamsSchema = resolver(z.stringbool().default(true))
export const TravelModeParamsSchema = resolver(
  z
    .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
    .default('car'),
)
export const UphillEfficiencyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  ),
)
export const VehicleAxleWeightParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0),
)
export const VehicleCommercialParamsSchema = resolver(z.stringbool().default(false))
export const VehicleEngineTypeParamsSchema = resolver(
  z.enum(['combustion', 'electric']).default('combustion'),
)
export const VehicleHeadingParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0).max(359),
  ),
)
export const VehicleHeightParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    )
    .default(0),
)
export const VehicleLengthParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    )
    .default(0),
)
export const VehicleLoadTypeParamsSchema = resolver(z.string())
export const VehicleMaxSpeedParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0),
)
export const VehicleWeightParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    )
    .default(0),
)
export const VehicleWidthParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    )
    .default(0),
)
export const VersionNumberParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.literal(1),
  ),
)
export const WindingnessParamsSchema = resolver(z.enum(['low', 'normal', 'high']).default('normal'))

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

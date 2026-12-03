import { defineHandler } from 'hono/factory'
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

export type CalculateRoutePostDataParameters = z.infer<
  typeof CalculateRoutePostDataParametersSchema
>

export const AccelerationEfficiencyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const AlternativeTypeParamsSchema = z.enum(['anyRoute', 'betterRoute']).default('anyRoute')
export const ArriveAtParamsSchema = z.string()
export const AuxiliaryPowerInLitersPerHourParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const AuxiliaryPowerInkWParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const AvoidParamsSchema = z.string()
export const AvoidInCalculateReachableRangeParamsSchema = z.string()
export const CallbackParamsSchema = z.string().default('callback')
export const ComputeBestOrderParamsSchema = z.stringbool().default(false)
export const ComputeTravelTimeForParamsSchema = z.enum(['none', 'all']).default('none')
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = z
  .string()
  .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = z
  .string()
  .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
export const ContentTypeParamsSchema = z.enum(['xml', 'json', 'jsonp']).default('xml')
export const CurrentChargeInkWhParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32().min(0),
)
export const CurrentFuelInLitersParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const DecelerationEfficiencyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const DepartAtParamsSchema = z.string().default('now')
export const DownhillEfficiencyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const EnergyBudgetInkWhParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32().min(0),
)
export const FuelBudgetInLitersParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32().min(0),
)
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const HillinessParamsSchema = z.enum(['low', 'normal', 'high']).default('normal')
export const InstructionsTypeParamsSchema = z.enum(['coded', 'text', 'tagged'])
export const LanguageParamsSchema = z.string().default('en-GB')
export const LocationsParamsSchema = z.string()
export const MaxAlternativesParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0).max(5),
  )
  .default(0)
export const MaxChargeInkWhParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const MinDeviationDistanceParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const MinDeviationTimeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const OriginParamsSchema = z.string()
export const ReportParamsSchema = z.literal('effectiveSettings')
export const RouteRepresentationParamsSchema = z.enum(['polyline', 'none']).default('polyline')
export const RouteTypeParamsSchema = z
  .enum(['fastest', 'shortest', 'eco', 'thrilling'])
  .default('fastest')
export const SectionTypeParamsSchema = z.string().default('travelMode')
export const TimeBudgetInSecParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32().min(0),
)
export const TrafficParamsSchema = z.stringbool().default(true)
export const TravelModeParamsSchema = z
  .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
  .default('car')
export const UphillEfficiencyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.float32(),
)
export const VehicleAxleWeightParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const VehicleCommercialParamsSchema = z.stringbool().default(false)
export const VehicleEngineTypeParamsSchema = z
  .enum(['combustion', 'electric'])
  .default('combustion')
export const VehicleHeadingParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0).max(359),
)
export const VehicleHeightParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  )
  .default(0)
export const VehicleLengthParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  )
  .default(0)
export const VehicleLoadTypeParamsSchema = z.string()
export const VehicleMaxSpeedParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const VehicleWeightParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const VehicleWidthParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  )
  .default(0)
export const VersionNumberParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.literal(1),
)
export const WindingnessParamsSchema = z.enum(['low', 'normal', 'high']).default('normal')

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

export const getRoutingVersionNumberCalculateReachableRangeOriginContentTypeHandler = defineHandler(
  {
    param: z.object({
      versionNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.literal(1),
      ),
      origin: z.string(),
      contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
    }),
    query: z.object({
      fuelBudgetInLiters: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0),
        )
        .exactOptional(),
      energyBudgetInkWh: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0),
        )
        .exactOptional(),
      timeBudgetInSec: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0),
        )
        .exactOptional(),
      callback: z.string().default('callback').exactOptional(),
      report: z.literal('effectiveSettings').exactOptional(),
      departAt: z.string().default('now').exactOptional(),
      arriveAt: z.string().exactOptional(),
      routeType: z
        .enum(['fastest', 'shortest', 'eco', 'thrilling'])
        .default('fastest')
        .exactOptional(),
      traffic: z.stringbool().default(true).exactOptional(),
      avoid: z.string().exactOptional(),
      travelMode: z
        .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
        .default('car')
        .exactOptional(),
      hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
      windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
      vehicleMaxSpeed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      vehicleWeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      vehicleAxleWeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      vehicleLength: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      vehicleWidth: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      vehicleHeight: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      vehicleCommercial: z.stringbool().default(false).exactOptional(),
      vehicleLoadType: z.string().exactOptional(),
      constantSpeedConsumptionInLitersPerHundredkm: z
        .string()
        .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
        .exactOptional(),
      currentFuelInLiters: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      auxiliaryPowerInLitersPerHour: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      fuelEnergyDensityInMJoulesPerLiter: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      accelerationEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      decelerationEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      uphillEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      downhillEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
      constantSpeedConsumptionInkWhPerHundredkm: z
        .string()
        .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
        .exactOptional(),
    }),
  },
)

export const postRoutingVersionNumberCalculateReachableRangeOriginContentTypeHandler =
  defineHandler({
    param: z.object({
      versionNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.literal(1),
      ),
      origin: z.string(),
      contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
    }),
    query: z.object({
      fuelBudgetInLiters: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0),
        )
        .exactOptional(),
      energyBudgetInkWh: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0),
        )
        .exactOptional(),
      timeBudgetInSec: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0),
        )
        .exactOptional(),
      callback: z.string().default('callback').exactOptional(),
      report: z.literal('effectiveSettings').exactOptional(),
      departAt: z.string().default('now').exactOptional(),
      arriveAt: z.string().exactOptional(),
      routeType: z
        .enum(['fastest', 'shortest', 'eco', 'thrilling'])
        .default('fastest')
        .exactOptional(),
      traffic: z.stringbool().default(true).exactOptional(),
      avoid: z.string().exactOptional(),
      travelMode: z
        .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
        .default('car')
        .exactOptional(),
      hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
      windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
      vehicleMaxSpeed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      vehicleWeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      vehicleAxleWeight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      vehicleLength: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      vehicleWidth: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      vehicleHeight: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .default(0)
        .exactOptional(),
      vehicleCommercial: z.stringbool().default(false).exactOptional(),
      vehicleLoadType: z.string().exactOptional(),
      constantSpeedConsumptionInLitersPerHundredkm: z
        .string()
        .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
        .exactOptional(),
      currentFuelInLiters: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      auxiliaryPowerInLitersPerHour: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      fuelEnergyDensityInMJoulesPerLiter: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      accelerationEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      decelerationEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      uphillEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      downhillEfficiency: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
      constantSpeedConsumptionInkWhPerHundredkm: z
        .string()
        .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
        .exactOptional(),
    }),
    json: CalculateReachableRangePostDataParametersSchema,
  })

export const getRoutingVersionNumberCalculateRouteLocationsContentTypeHandler = defineHandler({
  param: z.object({
    versionNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.literal(1),
    ),
    locations: z.string(),
    contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
  }),
  query: z.object({
    maxAlternatives: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(5),
      )
      .default(0)
      .exactOptional(),
    alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
    minDeviationDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    minDeviationTime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
    language: z.string().default('en-GB').exactOptional(),
    computeBestOrder: z.stringbool().default(false).exactOptional(),
    routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
    computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
    vehicleHeading: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(359),
      )
      .exactOptional(),
    sectionType: z.string().default('travelMode').exactOptional(),
    callback: z.string().default('callback').exactOptional(),
    report: z.literal('effectiveSettings').exactOptional(),
    departAt: z.string().default('now').exactOptional(),
    arriveAt: z.string().exactOptional(),
    routeType: z
      .enum(['fastest', 'shortest', 'eco', 'thrilling'])
      .default('fastest')
      .exactOptional(),
    traffic: z.stringbool().default(true).exactOptional(),
    avoid: z.string().exactOptional(),
    travelMode: z
      .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
      .default('car')
      .exactOptional(),
    hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
    windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
    vehicleMaxSpeed: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    vehicleWeight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    vehicleAxleWeight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    vehicleLength: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(0)
      .exactOptional(),
    vehicleWidth: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(0)
      .exactOptional(),
    vehicleHeight: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(0)
      .exactOptional(),
    vehicleCommercial: z.stringbool().default(false).exactOptional(),
    vehicleLoadType: z.string().exactOptional(),
    vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
    constantSpeedConsumptionInLitersPerHundredkm: z
      .string()
      .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
      .exactOptional(),
    currentFuelInLiters: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    auxiliaryPowerInLitersPerHour: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    fuelEnergyDensityInMJoulesPerLiter: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    accelerationEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    decelerationEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    uphillEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    downhillEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    constantSpeedConsumptionInkWhPerHundredkm: z
      .string()
      .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
      .exactOptional(),
  }),
})

export const postRoutingVersionNumberCalculateRouteLocationsContentTypeHandler = defineHandler({
  param: z.object({
    versionNumber: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.literal(1),
    ),
    locations: z.string(),
    contentType: z.enum(['xml', 'json', 'jsonp']).default('xml'),
  }),
  query: z.object({
    maxAlternatives: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(5),
      )
      .default(0)
      .exactOptional(),
    alternativeType: z.enum(['anyRoute', 'betterRoute']).default('anyRoute').exactOptional(),
    minDeviationDistance: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    minDeviationTime: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    instructionsType: z.enum(['coded', 'text', 'tagged']).exactOptional(),
    language: z.string().default('en-GB').exactOptional(),
    computeBestOrder: z.stringbool().default(false).exactOptional(),
    routeRepresentation: z.enum(['polyline', 'none']).default('polyline').exactOptional(),
    computeTravelTimeFor: z.enum(['none', 'all']).default('none').exactOptional(),
    vehicleHeading: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0).max(359),
      )
      .exactOptional(),
    sectionType: z.string().default('travelMode').exactOptional(),
    callback: z.string().default('callback').exactOptional(),
    report: z.literal('effectiveSettings').exactOptional(),
    departAt: z.string().default('now').exactOptional(),
    arriveAt: z.string().exactOptional(),
    routeType: z
      .enum(['fastest', 'shortest', 'eco', 'thrilling'])
      .default('fastest')
      .exactOptional(),
    traffic: z.stringbool().default(true).exactOptional(),
    avoid: z.string().exactOptional(),
    travelMode: z
      .enum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'])
      .default('car')
      .exactOptional(),
    hilliness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
    windingness: z.enum(['low', 'normal', 'high']).default('normal').exactOptional(),
    vehicleMaxSpeed: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    vehicleWeight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    vehicleAxleWeight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    vehicleLength: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(0)
      .exactOptional(),
    vehicleWidth: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(0)
      .exactOptional(),
    vehicleHeight: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(0)
      .exactOptional(),
    vehicleCommercial: z.stringbool().default(false).exactOptional(),
    vehicleLoadType: z.string().exactOptional(),
    vehicleEngineType: z.enum(['combustion', 'electric']).default('combustion').exactOptional(),
    constantSpeedConsumptionInLitersPerHundredkm: z
      .string()
      .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
      .exactOptional(),
    currentFuelInLiters: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    auxiliaryPowerInLitersPerHour: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    fuelEnergyDensityInMJoulesPerLiter: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    accelerationEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    decelerationEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    uphillEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    downhillEfficiency: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    constantSpeedConsumptionInkWhPerHundredkm: z
      .string()
      .regex(/^((\d+\.?\d*,\d+\.?\d*):?)+$/)
      .exactOptional(),
  }),
  json: CalculateRoutePostDataParametersSchema,
})

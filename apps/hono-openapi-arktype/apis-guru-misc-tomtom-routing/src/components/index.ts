import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CalculateReachableRangePostDataParametersSchema = type({
  'allowVignette?': 'string[]',
  'avoidAreas?': type({
    'rectangles?': type(
      type({
        'northEastCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
        'southWestCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
      }),
    ).array(),
  }),
  'avoidVignette?': 'string[]',
}).configure({ ref: 'calculateReachableRangePostDataParameters' })

export type CalculateReachableRangePostDataParameters =
  typeof CalculateReachableRangePostDataParametersSchema.infer

export const CalculateRoutePostDataParametersSchema = type({
  'allowVignette?': 'string[]',
  'avoidAreas?': type({
    'rectangles?': type(
      type({
        'northEastCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
        'southWestCorner?': type({ 'latitude?': 'string', 'longitude?': 'string' }),
      }),
    ).array(),
  }),
  'avoidVignette?': 'string[]',
  'supportingPoints?': type(type({ 'latitude?': 'string', 'longitude?': 'string' })).array(),
}).configure({ ref: 'calculateRoutePostDataParameters' })

export type CalculateRoutePostDataParameters = typeof CalculateRoutePostDataParametersSchema.infer

export const AccelerationEfficiencyParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const AlternativeTypeParamsSchema = resolver(type("'anyRoute' | 'betterRoute'"))
export const ArriveAtParamsSchema = resolver(type('string'))
export const AuxiliaryPowerInLitersPerHourParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const AuxiliaryPowerInkWParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const AvoidParamsSchema = resolver(type('string'))
export const AvoidInCalculateReachableRangeParamsSchema = resolver(type('string'))
export const CallbackParamsSchema = resolver(type('string'))
export const ComputeBestOrderParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ComputeTravelTimeForParamsSchema = resolver(type("'none' | 'all'"))
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = resolver(
  type('string').and(/^((\d+\.?\d*,\d+\.?\d*):?)+$/),
)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = resolver(
  type('string').and(/^((\d+\.?\d*,\d+\.?\d*):?)+$/),
)
export const ContentTypeParamsSchema = resolver(type("'xml' | 'json' | 'jsonp'"))
export const CurrentChargeInkWhParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0)),
)
export const CurrentFuelInLitersParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const DecelerationEfficiencyParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const DepartAtParamsSchema = resolver(type('string'))
export const DownhillEfficiencyParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const EnergyBudgetInkWhParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0)),
)
export const FuelBudgetInLitersParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0)),
)
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const HillinessParamsSchema = resolver(type("'low' | 'normal' | 'high'"))
export const InstructionsTypeParamsSchema = resolver(type("'coded' | 'text' | 'tagged'"))
export const LanguageParamsSchema = resolver(type('string'))
export const LocationsParamsSchema = resolver(type('string'))
export const MaxAlternativesParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0 & number.integer <= 5'),
)
export const MaxChargeInkWhParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const MinDeviationDistanceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const MinDeviationTimeParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const OriginParamsSchema = resolver(type('string'))
export const ReportParamsSchema = resolver(type("'effectiveSettings'"))
export const RouteRepresentationParamsSchema = resolver(type("'polyline' | 'none'"))
export const RouteTypeParamsSchema = resolver(type("'fastest' | 'shortest' | 'eco' | 'thrilling'"))
export const SectionTypeParamsSchema = resolver(type('string'))
export const TimeBudgetInSecParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0)),
)
export const TrafficParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const TravelModeParamsSchema = resolver(
  type("'car' | 'truck' | 'taxi' | 'bus' | 'van' | 'motorcycle' | 'bicycle' | 'pedestrian'"),
)
export const UphillEfficiencyParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const VehicleAxleWeightParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const VehicleCommercialParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const VehicleEngineTypeParamsSchema = resolver(type("'combustion' | 'electric'"))
export const VehicleHeadingParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0 & number.integer <= 359'),
)
export const VehicleHeightParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const VehicleLengthParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const VehicleLoadTypeParamsSchema = resolver(type('string'))
export const VehicleMaxSpeedParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const VehicleWeightParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const VehicleWidthParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const VersionNumberParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('1'),
)
export const WindingnessParamsSchema = resolver(type("'low' | 'normal' | 'high'"))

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

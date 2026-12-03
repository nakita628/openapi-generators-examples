import { type } from 'arktype'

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
})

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
})

export type CalculateRoutePostDataParameters = typeof CalculateRoutePostDataParametersSchema.infer

export const AccelerationEfficiencyParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const AlternativeTypeParamsSchema = type("'anyRoute' | 'betterRoute'")
export const ArriveAtParamsSchema = type('string')
export const AuxiliaryPowerInLitersPerHourParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const AuxiliaryPowerInkWParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const AvoidParamsSchema = type('string')
export const AvoidInCalculateReachableRangeParamsSchema = type('string')
export const CallbackParamsSchema = type('string')
export const ComputeBestOrderParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ComputeTravelTimeForParamsSchema = type("'none' | 'all'")
export const ConstantSpeedConsumptionInLitersPerHundredkmParamsSchema = type('string').and(
  /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
)
export const ConstantSpeedConsumptionInkWhPerHundredkmParamsSchema = type('string').and(
  /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
)
export const ContentTypeParamsSchema = type("'xml' | 'json' | 'jsonp'")
export const CurrentChargeInkWhParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0))
export const CurrentFuelInLitersParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const DecelerationEfficiencyParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const DepartAtParamsSchema = type('string')
export const DownhillEfficiencyParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const EnergyBudgetInkWhParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0))
export const FuelBudgetInLitersParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0))
export const FuelEnergyDensityInMJoulesPerLiterParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const HillinessParamsSchema = type("'low' | 'normal' | 'high'")
export const InstructionsTypeParamsSchema = type("'coded' | 'text' | 'tagged'")
export const LanguageParamsSchema = type('string')
export const LocationsParamsSchema = type('string')
export const MaxAlternativesParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0 & number.integer <= 5')
export const MaxChargeInkWhParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const MinDeviationDistanceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MinDeviationTimeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OriginParamsSchema = type('string')
export const ReportParamsSchema = type("'effectiveSettings'")
export const RouteRepresentationParamsSchema = type("'polyline' | 'none'")
export const RouteTypeParamsSchema = type("'fastest' | 'shortest' | 'eco' | 'thrilling'")
export const SectionTypeParamsSchema = type('string')
export const TimeBudgetInSecParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38).atLeast(0))
export const TrafficParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const TravelModeParamsSchema = type(
  "'car' | 'truck' | 'taxi' | 'bus' | 'van' | 'motorcycle' | 'bicycle' | 'pedestrian'",
)
export const UphillEfficiencyParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const VehicleAxleWeightParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const VehicleCommercialParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const VehicleEngineTypeParamsSchema = type("'combustion' | 'electric'")
export const VehicleHeadingParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0 & number.integer <= 359')
export const VehicleHeightParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const VehicleLengthParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const VehicleLoadTypeParamsSchema = type('string')
export const VehicleMaxSpeedParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const VehicleWeightParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const VehicleWidthParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const VersionNumberParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('1')
export const WindingnessParamsSchema = type("'low' | 'normal' | 'high'")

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

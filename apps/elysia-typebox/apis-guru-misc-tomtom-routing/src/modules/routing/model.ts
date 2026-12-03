import { t, type UnwrapSchema } from 'elysia'

export const RoutingModel = {
  getRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    origin: t.String(),
    contentType: t.UnionEnum(['xml', 'json', 'jsonp'], { default: 'xml' }),
  }),
  getRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeQuery: t.Object({
    fuelBudgetInLiters: t.Optional(t.Number({ format: 'float', minimum: 0 })),
    energyBudgetInkWh: t.Optional(t.Number({ format: 'float', minimum: 0 })),
    timeBudgetInSec: t.Optional(t.Number({ format: 'float', minimum: 0 })),
    callback: t.Optional(t.String({ default: 'callback' })),
    report: t.Optional(t.Literal('effectiveSettings')),
    departAt: t.Optional(t.String({ default: 'now' })),
    arriveAt: t.Optional(t.String()),
    routeType: t.Optional(
      t.UnionEnum(['fastest', 'shortest', 'eco', 'thrilling'], { default: 'fastest' }),
    ),
    traffic: t.Optional(t.Boolean({ default: true })),
    avoid: t.Optional(t.String()),
    travelMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'], {
        default: 'car',
      }),
    ),
    hilliness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    windingness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    vehicleMaxSpeed: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleAxleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleLength: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleWidth: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleHeight: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleCommercial: t.Optional(t.Boolean({ default: false })),
    vehicleLoadType: t.Optional(t.String()),
    constantSpeedConsumptionInLitersPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
    currentFuelInLiters: t.Optional(t.Number({ format: 'float' })),
    auxiliaryPowerInLitersPerHour: t.Optional(t.Number({ format: 'float' })),
    fuelEnergyDensityInMJoulesPerLiter: t.Optional(t.Number({ format: 'float' })),
    accelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    decelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    uphillEfficiency: t.Optional(t.Number({ format: 'float' })),
    downhillEfficiency: t.Optional(t.Number({ format: 'float' })),
    vehicleEngineType: t.Optional(
      t.UnionEnum(['combustion', 'electric'], { default: 'combustion' }),
    ),
    constantSpeedConsumptionInkWhPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
  }),
  postRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    origin: t.String(),
    contentType: t.UnionEnum(['xml', 'json', 'jsonp'], { default: 'xml' }),
  }),
  postRoutingByVersionNumberCalculateReachableRangeByOriginByContentTypeQuery: t.Object({
    fuelBudgetInLiters: t.Optional(t.Number({ format: 'float', minimum: 0 })),
    energyBudgetInkWh: t.Optional(t.Number({ format: 'float', minimum: 0 })),
    timeBudgetInSec: t.Optional(t.Number({ format: 'float', minimum: 0 })),
    callback: t.Optional(t.String({ default: 'callback' })),
    report: t.Optional(t.Literal('effectiveSettings')),
    departAt: t.Optional(t.String({ default: 'now' })),
    arriveAt: t.Optional(t.String()),
    routeType: t.Optional(
      t.UnionEnum(['fastest', 'shortest', 'eco', 'thrilling'], { default: 'fastest' }),
    ),
    traffic: t.Optional(t.Boolean({ default: true })),
    avoid: t.Optional(t.String()),
    travelMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'], {
        default: 'car',
      }),
    ),
    hilliness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    windingness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    vehicleMaxSpeed: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleAxleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleLength: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleWidth: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleHeight: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleCommercial: t.Optional(t.Boolean({ default: false })),
    vehicleLoadType: t.Optional(t.String()),
    constantSpeedConsumptionInLitersPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
    currentFuelInLiters: t.Optional(t.Number({ format: 'float' })),
    auxiliaryPowerInLitersPerHour: t.Optional(t.Number({ format: 'float' })),
    fuelEnergyDensityInMJoulesPerLiter: t.Optional(t.Number({ format: 'float' })),
    accelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    decelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    uphillEfficiency: t.Optional(t.Number({ format: 'float' })),
    downhillEfficiency: t.Optional(t.Number({ format: 'float' })),
    vehicleEngineType: t.Optional(
      t.UnionEnum(['combustion', 'electric'], { default: 'combustion' }),
    ),
    constantSpeedConsumptionInkWhPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
  }),
  getRoutingByVersionNumberCalculateRouteByLocationsByContentTypeParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    locations: t.String(),
    contentType: t.UnionEnum(['xml', 'json', 'jsonp'], { default: 'xml' }),
  }),
  getRoutingByVersionNumberCalculateRouteByLocationsByContentTypeQuery: t.Object({
    maxAlternatives: t.Optional(t.Integer({ minimum: 0, maximum: 5, default: 0 })),
    alternativeType: t.Optional(t.UnionEnum(['anyRoute', 'betterRoute'], { default: 'anyRoute' })),
    minDeviationDistance: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    minDeviationTime: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    instructionsType: t.Optional(t.UnionEnum(['coded', 'text', 'tagged'], { default: undefined })),
    language: t.Optional(t.String({ default: 'en-GB' })),
    computeBestOrder: t.Optional(t.Boolean({ default: false })),
    routeRepresentation: t.Optional(t.UnionEnum(['polyline', 'none'], { default: 'polyline' })),
    computeTravelTimeFor: t.Optional(t.UnionEnum(['none', 'all'], { default: 'none' })),
    vehicleHeading: t.Optional(t.Integer({ minimum: 0, maximum: 359 })),
    sectionType: t.Optional(t.String({ default: 'travelMode' })),
    callback: t.Optional(t.String({ default: 'callback' })),
    report: t.Optional(t.Literal('effectiveSettings')),
    departAt: t.Optional(t.String({ default: 'now' })),
    arriveAt: t.Optional(t.String()),
    routeType: t.Optional(
      t.UnionEnum(['fastest', 'shortest', 'eco', 'thrilling'], { default: 'fastest' }),
    ),
    traffic: t.Optional(t.Boolean({ default: true })),
    avoid: t.Optional(t.String()),
    travelMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'], {
        default: 'car',
      }),
    ),
    hilliness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    windingness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    vehicleMaxSpeed: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleAxleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleLength: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleWidth: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleHeight: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleCommercial: t.Optional(t.Boolean({ default: false })),
    vehicleLoadType: t.Optional(t.String()),
    vehicleEngineType: t.Optional(
      t.UnionEnum(['combustion', 'electric'], { default: 'combustion' }),
    ),
    constantSpeedConsumptionInLitersPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
    currentFuelInLiters: t.Optional(t.Number({ format: 'float' })),
    auxiliaryPowerInLitersPerHour: t.Optional(t.Number({ format: 'float' })),
    fuelEnergyDensityInMJoulesPerLiter: t.Optional(t.Number({ format: 'float' })),
    accelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    decelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    uphillEfficiency: t.Optional(t.Number({ format: 'float' })),
    downhillEfficiency: t.Optional(t.Number({ format: 'float' })),
    constantSpeedConsumptionInkWhPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
  }),
  postRoutingByVersionNumberCalculateRouteByLocationsByContentTypeParams: t.Object({
    versionNumber: t
      .Transform(t.Union([t.Literal('1'), t.Literal(1)]))
      .Decode((v): 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    locations: t.String(),
    contentType: t.UnionEnum(['xml', 'json', 'jsonp'], { default: 'xml' }),
  }),
  postRoutingByVersionNumberCalculateRouteByLocationsByContentTypeQuery: t.Object({
    maxAlternatives: t.Optional(t.Integer({ minimum: 0, maximum: 5, default: 0 })),
    alternativeType: t.Optional(t.UnionEnum(['anyRoute', 'betterRoute'], { default: 'anyRoute' })),
    minDeviationDistance: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    minDeviationTime: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    instructionsType: t.Optional(t.UnionEnum(['coded', 'text', 'tagged'], { default: undefined })),
    language: t.Optional(t.String({ default: 'en-GB' })),
    computeBestOrder: t.Optional(t.Boolean({ default: false })),
    routeRepresentation: t.Optional(t.UnionEnum(['polyline', 'none'], { default: 'polyline' })),
    computeTravelTimeFor: t.Optional(t.UnionEnum(['none', 'all'], { default: 'none' })),
    vehicleHeading: t.Optional(t.Integer({ minimum: 0, maximum: 359 })),
    sectionType: t.Optional(t.String({ default: 'travelMode' })),
    callback: t.Optional(t.String({ default: 'callback' })),
    report: t.Optional(t.Literal('effectiveSettings')),
    departAt: t.Optional(t.String({ default: 'now' })),
    arriveAt: t.Optional(t.String()),
    routeType: t.Optional(
      t.UnionEnum(['fastest', 'shortest', 'eco', 'thrilling'], { default: 'fastest' }),
    ),
    traffic: t.Optional(t.Boolean({ default: true })),
    avoid: t.Optional(t.String()),
    travelMode: t.Optional(
      t.UnionEnum(['car', 'truck', 'taxi', 'bus', 'van', 'motorcycle', 'bicycle', 'pedestrian'], {
        default: 'car',
      }),
    ),
    hilliness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    windingness: t.Optional(t.UnionEnum(['low', 'normal', 'high'], { default: 'normal' })),
    vehicleMaxSpeed: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleAxleWeight: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    vehicleLength: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleWidth: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleHeight: t.Optional(t.Number({ format: 'float', default: 0 })),
    vehicleCommercial: t.Optional(t.Boolean({ default: false })),
    vehicleLoadType: t.Optional(t.String()),
    vehicleEngineType: t.Optional(
      t.UnionEnum(['combustion', 'electric'], { default: 'combustion' }),
    ),
    constantSpeedConsumptionInLitersPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
    currentFuelInLiters: t.Optional(t.Number({ format: 'float' })),
    auxiliaryPowerInLitersPerHour: t.Optional(t.Number({ format: 'float' })),
    fuelEnergyDensityInMJoulesPerLiter: t.Optional(t.Number({ format: 'float' })),
    accelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    decelerationEfficiency: t.Optional(t.Number({ format: 'float' })),
    uphillEfficiency: t.Optional(t.Number({ format: 'float' })),
    downhillEfficiency: t.Optional(t.Number({ format: 'float' })),
    constantSpeedConsumptionInkWhPerHundredkm: t.Optional(
      t.String({ pattern: '^((\\d+\\.?\\d*,\\d+\\.?\\d*):?)+$' }),
    ),
  }),
} as const

export type RoutingModel = {
  [k in keyof typeof RoutingModel]: UnwrapSchema<(typeof RoutingModel)[k]>
}

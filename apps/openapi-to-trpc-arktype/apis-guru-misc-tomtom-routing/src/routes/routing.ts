import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const routingRouter = t.router({
  getRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      type({
        versionNumber: '1',
        origin: 'string',
        contentType: "'xml' | 'json' | 'jsonp'",
        'fuelBudgetInLiters?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0),
        'energyBudgetInkWh?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0),
        'timeBudgetInSec?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0),
        'callback?': 'string',
        'report?': "'effectiveSettings'",
        'departAt?': 'string',
        'arriveAt?': 'string',
        'routeType?': "'fastest' | 'shortest' | 'eco' | 'thrilling'",
        'traffic?': 'boolean',
        'avoid?': 'string',
        'travelMode?':
          "'car' | 'truck' | 'taxi' | 'bus' | 'van' | 'motorcycle' | 'bicycle' | 'pedestrian'",
        'hilliness?': "'low' | 'normal' | 'high'",
        'windingness?': "'low' | 'normal' | 'high'",
        'vehicleMaxSpeed?': 'number.integer',
        'vehicleWeight?': 'number.integer',
        'vehicleAxleWeight?': 'number.integer',
        'vehicleLength?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleWidth?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleHeight?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleCommercial?': 'boolean',
        'vehicleLoadType?': 'string',
        'constantSpeedConsumptionInLitersPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
        'currentFuelInLiters?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'auxiliaryPowerInLitersPerHour?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'fuelEnergyDensityInMJoulesPerLiter?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'accelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'decelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'uphillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'downhillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleEngineType?': "'combustion' | 'electric'",
        'constantSpeedConsumptionInkWhPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateReachableRangeOriginContentType: t.procedure
    .input(
      type({
        versionNumber: '1',
        origin: 'string',
        contentType: "'xml' | 'json' | 'jsonp'",
        'fuelBudgetInLiters?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0),
        'energyBudgetInkWh?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0),
        'timeBudgetInSec?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(0),
        'callback?': 'string',
        'report?': "'effectiveSettings'",
        'departAt?': 'string',
        'arriveAt?': 'string',
        'routeType?': "'fastest' | 'shortest' | 'eco' | 'thrilling'",
        'traffic?': 'boolean',
        'avoid?': 'string',
        'travelMode?':
          "'car' | 'truck' | 'taxi' | 'bus' | 'van' | 'motorcycle' | 'bicycle' | 'pedestrian'",
        'hilliness?': "'low' | 'normal' | 'high'",
        'windingness?': "'low' | 'normal' | 'high'",
        'vehicleMaxSpeed?': 'number.integer',
        'vehicleWeight?': 'number.integer',
        'vehicleAxleWeight?': 'number.integer',
        'vehicleLength?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleWidth?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleHeight?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleCommercial?': 'boolean',
        'vehicleLoadType?': 'string',
        'constantSpeedConsumptionInLitersPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
        'currentFuelInLiters?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'auxiliaryPowerInLitersPerHour?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'fuelEnergyDensityInMJoulesPerLiter?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'accelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'decelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'uphillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'downhillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleEngineType?': "'combustion' | 'electric'",
        'constantSpeedConsumptionInkWhPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      type({
        versionNumber: '1',
        locations: 'string',
        contentType: "'xml' | 'json' | 'jsonp'",
        'maxAlternatives?': 'number.integer >= 0 & number.integer <= 5',
        'alternativeType?': "'anyRoute' | 'betterRoute'",
        'minDeviationDistance?': 'number.integer',
        'minDeviationTime?': 'number.integer',
        'instructionsType?': "'coded' | 'text' | 'tagged'",
        'language?': 'string',
        'computeBestOrder?': 'boolean',
        'routeRepresentation?': "'polyline' | 'none'",
        'computeTravelTimeFor?': "'none' | 'all'",
        'vehicleHeading?': 'number.integer >= 0 & number.integer <= 359',
        'sectionType?': 'string',
        'callback?': 'string',
        'report?': "'effectiveSettings'",
        'departAt?': 'string',
        'arriveAt?': 'string',
        'routeType?': "'fastest' | 'shortest' | 'eco' | 'thrilling'",
        'traffic?': 'boolean',
        'avoid?': 'string',
        'travelMode?':
          "'car' | 'truck' | 'taxi' | 'bus' | 'van' | 'motorcycle' | 'bicycle' | 'pedestrian'",
        'hilliness?': "'low' | 'normal' | 'high'",
        'windingness?': "'low' | 'normal' | 'high'",
        'vehicleMaxSpeed?': 'number.integer',
        'vehicleWeight?': 'number.integer',
        'vehicleAxleWeight?': 'number.integer',
        'vehicleLength?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleWidth?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleHeight?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleCommercial?': 'boolean',
        'vehicleLoadType?': 'string',
        'vehicleEngineType?': "'combustion' | 'electric'",
        'constantSpeedConsumptionInLitersPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
        'currentFuelInLiters?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'auxiliaryPowerInLitersPerHour?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'fuelEnergyDensityInMJoulesPerLiter?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'accelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'decelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'uphillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'downhillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'constantSpeedConsumptionInkWhPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoutingVersionNumberCalculateRouteLocationsContentType: t.procedure
    .input(
      type({
        versionNumber: '1',
        locations: 'string',
        contentType: "'xml' | 'json' | 'jsonp'",
        'maxAlternatives?': 'number.integer >= 0 & number.integer <= 5',
        'alternativeType?': "'anyRoute' | 'betterRoute'",
        'minDeviationDistance?': 'number.integer',
        'minDeviationTime?': 'number.integer',
        'instructionsType?': "'coded' | 'text' | 'tagged'",
        'language?': 'string',
        'computeBestOrder?': 'boolean',
        'routeRepresentation?': "'polyline' | 'none'",
        'computeTravelTimeFor?': "'none' | 'all'",
        'vehicleHeading?': 'number.integer >= 0 & number.integer <= 359',
        'sectionType?': 'string',
        'callback?': 'string',
        'report?': "'effectiveSettings'",
        'departAt?': 'string',
        'arriveAt?': 'string',
        'routeType?': "'fastest' | 'shortest' | 'eco' | 'thrilling'",
        'traffic?': 'boolean',
        'avoid?': 'string',
        'travelMode?':
          "'car' | 'truck' | 'taxi' | 'bus' | 'van' | 'motorcycle' | 'bicycle' | 'pedestrian'",
        'hilliness?': "'low' | 'normal' | 'high'",
        'windingness?': "'low' | 'normal' | 'high'",
        'vehicleMaxSpeed?': 'number.integer',
        'vehicleWeight?': 'number.integer',
        'vehicleAxleWeight?': 'number.integer',
        'vehicleLength?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleWidth?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleHeight?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'vehicleCommercial?': 'boolean',
        'vehicleLoadType?': 'string',
        'vehicleEngineType?': "'combustion' | 'electric'",
        'constantSpeedConsumptionInLitersPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
        'currentFuelInLiters?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'auxiliaryPowerInLitersPerHour?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'fuelEnergyDensityInMJoulesPerLiter?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'accelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'decelerationEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'uphillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'downhillEfficiency?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        'constantSpeedConsumptionInkWhPerHundredkm?': type('string').and(
          /^((\d+\.?\d*,\d+\.?\d*):?)+$/,
        ),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

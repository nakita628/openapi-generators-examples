import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AerodromeDistanceResponseSchema = type({ found: type({}) })

export type AerodromeDistanceResponse = typeof AerodromeDistanceResponseSchema.infer

export const AerodromePolyResponseSchema = type({ found: type({}) })

export type AerodromePolyResponse = typeof AerodromePolyResponseSchema.infer

export const AerodromeRouteResponseSchema = type({ found: type({}) })

export type AerodromeRouteResponse = typeof AerodromeRouteResponseSchema.infer

export const AerodromesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type AerodromesByDistance = typeof AerodromesByDistanceSchema.infer

export const AerodromesByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type AerodromesByPolygon = typeof AerodromesByPolygonSchema.infer

export const AerodromesByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type AerodromesByRoute = typeof AerodromesByRouteSchema.infer

export const AirspaceByDistanceSchema = type({
  asptypes: 'string[]',
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type AirspaceByDistance = typeof AirspaceByDistanceSchema.infer

export const AirspaceByPolygonSchema = type({ asptypes: 'string[]', poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type AirspaceByPolygon = typeof AirspaceByPolygonSchema.infer

export const AirspaceByRouteSchema = type({ asptypes: 'string[]', route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type AirspaceByRoute = typeof AirspaceByRouteSchema.infer

export const AirspaceDistanceResponseSchema = type({ found: type(type({})).array() })

export type AirspaceDistanceResponse = typeof AirspaceDistanceResponseSchema.infer

export const AirspacePolyResponseSchema = type({ found: type(type({})).array() })

export type AirspacePolyResponse = typeof AirspacePolyResponseSchema.infer

export const AirspaceRouteResponseSchema = type({ found: type(type({})).array() })

export type AirspaceRouteResponse = typeof AirspaceRouteResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
})

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({ 'detail?': type(ValidationErrorSchema).array() })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const NOTAMsByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type NOTAMsByDistance = typeof NOTAMsByDistanceSchema.infer

export const NOTAMsByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type NOTAMsByPolygon = typeof NOTAMsByPolygonSchema.infer

export const NOTAMsByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type NOTAMsByRoute = typeof NOTAMsByRouteSchema.infer

export const NOTAMsDistanceResponseSchema = type({ found: type({}) })

export type NOTAMsDistanceResponse = typeof NOTAMsDistanceResponseSchema.infer

export const NOTAMsPolyResponseSchema = type({ found: type({}) })

export type NOTAMsPolyResponse = typeof NOTAMsPolyResponseSchema.infer

export const NOTAMsRouteResponseSchema = type({ found: type({}) })

export type NOTAMsRouteResponse = typeof NOTAMsRouteResponseSchema.infer

export const ObstacleDistanceResponseSchema = type({ found: type({}) })

export type ObstacleDistanceResponse = typeof ObstacleDistanceResponseSchema.infer

export const ObstaclePolyResponseSchema = type({ found: type({}) })

export type ObstaclePolyResponse = typeof ObstaclePolyResponseSchema.infer

export const ObstacleRouteResponseSchema = type({ found: type({}) })

export type ObstacleRouteResponse = typeof ObstacleRouteResponseSchema.infer

export const ObstaclesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type ObstaclesByDistance = typeof ObstaclesByDistanceSchema.infer

export const ObstaclesByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type ObstaclesByPolygon = typeof ObstaclesByPolygonSchema.infer

export const ObstaclesByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type ObstaclesByRoute = typeof ObstaclesByRouteSchema.infer

export const SSAByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type SSAByDistance = typeof SSAByDistanceSchema.infer

export const SSAByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type SSAByPolygon = typeof SSAByPolygonSchema.infer

export const SSAByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type SSAByRoute = typeof SSAByRouteSchema.infer

export const SSADistanceResponseSchema = type({ found: type({}) })

export type SSADistanceResponse = typeof SSADistanceResponseSchema.infer

export const SSAPolyResponseSchema = type({ found: type({}) })

export type SSAPolyResponse = typeof SSAPolyResponseSchema.infer

export const SSARouteResponseSchema = type({ found: type({}) })

export type SSARouteResponse = typeof SSARouteResponseSchema.infer

export const UOAsByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type UOAsByDistance = typeof UOAsByDistanceSchema.infer

export const UOAsByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type UOAsByPolygon = typeof UOAsByPolygonSchema.infer

export const UOAsByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type UOAsByRoute = typeof UOAsByRouteSchema.infer

export const UOAsDistanceResponseSchema = type({ found: type({}) })

export type UOAsDistanceResponse = typeof UOAsDistanceResponseSchema.infer

export const UOAsPolyResponseSchema = type({ found: type({}) })

export type UOAsPolyResponse = typeof UOAsPolyResponseSchema.infer

export const UOAsRouteResponseSchema = type({ found: type({}) })

export type UOAsRouteResponse = typeof UOAsRouteResponseSchema.infer

export const VenueDistanceResponseSchema = type({ found: type({}) })

export type VenueDistanceResponse = typeof VenueDistanceResponseSchema.infer

export const VenuePolyResponseSchema = type({ found: type({}) })

export type VenuePolyResponse = typeof VenuePolyResponseSchema.infer

export const VenueRouteResponseSchema = type({ found: type({}) })

export type VenueRouteResponse = typeof VenueRouteResponseSchema.infer

export const VenuesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
}).describe('Geometry-defining arguments for point/distance requests')

export type VenuesByDistance = typeof VenuesByDistanceSchema.infer

export const VenuesByPolygonSchema = type({ poly: type({}) }).describe(
  'Geometry-defining arguments for polygon requests',
)

export type VenuesByPolygon = typeof VenuesByPolygonSchema.infer

export const VenuesByRouteSchema = type({ route: type({}) }).describe(
  'Geometry-defining arguments for along-route requests',
)

export type VenuesByRoute = typeof VenuesByRouteSchema.infer

export const WxByDistanceSchema = type({
  distance: 'number | number.integer',
  hours: 'number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
  wxtypes: 'string[]',
}).describe('Geometry-defining arguments for point/distance requests')

export type WxByDistance = typeof WxByDistanceSchema.infer

export const WxByPolygonSchema = type({
  hours: 'number.integer',
  poly: type({}),
  wxtypes: 'string[]',
}).describe('Geometry-defining arguments for polygon requests')

export type WxByPolygon = typeof WxByPolygonSchema.infer

export const WxByRouteSchema = type({
  hours: 'number.integer',
  route: type({}),
  wxtypes: 'string[]',
}).describe('Geometry-defining arguments for along-route requests')

export type WxByRoute = typeof WxByRouteSchema.infer

export const WxDistanceResponseSchema = type({ found: type({}) })

export type WxDistanceResponse = typeof WxDistanceResponseSchema.infer

export const WxPolyResponseSchema = type({ found: type({}) })

export type WxPolyResponse = typeof WxPolyResponseSchema.infer

export const WxRouteResponseSchema = type({ found: type({}) })

export type WxRouteResponse = typeof WxRouteResponseSchema.infer

export const postUsV1AerodromesDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': AerodromesByDistanceSchema['~standard'] },
  response: { '~standard': AerodromeDistanceResponseSchema['~standard'] },
})

export const postUsV1AerodromesPolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': AerodromesByPolygonSchema['~standard'] },
  response: { '~standard': AerodromePolyResponseSchema['~standard'] },
})

export const postUsV1AerodromesRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': AerodromesByRouteSchema['~standard'] },
  response: { '~standard': AerodromeRouteResponseSchema['~standard'] },
})

export const postUsV1AirspaceDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': AirspaceByDistanceSchema['~standard'] },
  response: { '~standard': AirspaceDistanceResponseSchema['~standard'] },
})

export const postUsV1AirspacePolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': AirspaceByPolygonSchema['~standard'] },
  response: { '~standard': AirspacePolyResponseSchema['~standard'] },
})

export const postUsV1AirspaceRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': AirspaceByRouteSchema['~standard'] },
  response: { '~standard': AirspaceRouteResponseSchema['~standard'] },
})

export const postUsV1ObstaclesDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': ObstaclesByDistanceSchema['~standard'] },
  response: { '~standard': ObstacleDistanceResponseSchema['~standard'] },
})

export const postUsV1ObstaclesPolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': ObstaclesByPolygonSchema['~standard'] },
  response: { '~standard': ObstaclePolyResponseSchema['~standard'] },
})

export const postUsV1ObstaclesRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': ObstaclesByRouteSchema['~standard'] },
  response: { '~standard': ObstacleRouteResponseSchema['~standard'] },
})

export const postUsV1RestrictionsDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': NOTAMsByDistanceSchema['~standard'] },
  response: { '~standard': NOTAMsDistanceResponseSchema['~standard'] },
})

export const postUsV1RestrictionsPolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': NOTAMsByPolygonSchema['~standard'] },
  response: { '~standard': NOTAMsPolyResponseSchema['~standard'] },
})

export const postUsV1RestrictionsRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': NOTAMsByRouteSchema['~standard'] },
  response: { '~standard': NOTAMsRouteResponseSchema['~standard'] },
})

export const postUsV1SsaDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': SSAByDistanceSchema['~standard'] },
  response: { '~standard': SSADistanceResponseSchema['~standard'] },
})

export const postUsV1SsaPolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': SSAByPolygonSchema['~standard'] },
  response: { '~standard': SSAPolyResponseSchema['~standard'] },
})

export const postUsV1SsaRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': SSAByRouteSchema['~standard'] },
  response: { '~standard': SSARouteResponseSchema['~standard'] },
})

export const postUsV1UoaDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': UOAsByDistanceSchema['~standard'] },
  response: { '~standard': UOAsDistanceResponseSchema['~standard'] },
})

export const postUsV1UoaPolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': UOAsByPolygonSchema['~standard'] },
  response: { '~standard': UOAsPolyResponseSchema['~standard'] },
})

export const postUsV1UoaRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': UOAsByRouteSchema['~standard'] },
  response: { '~standard': UOAsRouteResponseSchema['~standard'] },
})

export const postUsV1VenuesDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': VenuesByDistanceSchema['~standard'] },
  response: { '~standard': VenueDistanceResponseSchema['~standard'] },
})

export const postUsV1VenuesPolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': VenuesByPolygonSchema['~standard'] },
  response: { '~standard': VenuePolyResponseSchema['~standard'] },
})

export const postUsV1VenuesRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': VenuesByRouteSchema['~standard'] },
  response: { '~standard': VenueRouteResponseSchema['~standard'] },
})

export const postUsV1WxForecastDistanceQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': WxByDistanceSchema['~standard'] },
  response: { '~standard': WxDistanceResponseSchema['~standard'] },
})

export const postUsV1WxForecastPolygonQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': WxByPolygonSchema['~standard'] },
  response: { '~standard': WxPolyResponseSchema['~standard'] },
})

export const postUsV1WxForecastRouteQueryHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': WxByRouteSchema['~standard'] },
  response: { '~standard': WxRouteResponseSchema['~standard'] },
})

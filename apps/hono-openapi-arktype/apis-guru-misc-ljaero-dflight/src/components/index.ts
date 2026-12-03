import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AerodromeDistanceResponseSchema = type({ found: type({}) }).configure({
  ref: 'AerodromeDistanceResponse',
})

export type AerodromeDistanceResponse = typeof AerodromeDistanceResponseSchema.infer

export const AerodromePolyResponseSchema = type({ found: type({}) }).configure({
  ref: 'AerodromePolyResponse',
})

export type AerodromePolyResponse = typeof AerodromePolyResponseSchema.infer

export const AerodromeRouteResponseSchema = type({ found: type({}) }).configure({
  ref: 'AerodromeRouteResponse',
})

export type AerodromeRouteResponse = typeof AerodromeRouteResponseSchema.infer

export const AerodromesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'AerodromesByDistance' })

export type AerodromesByDistance = typeof AerodromesByDistanceSchema.infer

export const AerodromesByPolygonSchema = type({ poly: type({}) })
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'AerodromesByPolygon' })

export type AerodromesByPolygon = typeof AerodromesByPolygonSchema.infer

export const AerodromesByRouteSchema = type({ route: type({}) })
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'AerodromesByRoute' })

export type AerodromesByRoute = typeof AerodromesByRouteSchema.infer

export const AirspaceByDistanceSchema = type({
  asptypes: 'string[]',
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'AirspaceByDistance' })

export type AirspaceByDistance = typeof AirspaceByDistanceSchema.infer

export const AirspaceByPolygonSchema = type({ asptypes: 'string[]', poly: type({}) })
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'AirspaceByPolygon' })

export type AirspaceByPolygon = typeof AirspaceByPolygonSchema.infer

export const AirspaceByRouteSchema = type({ asptypes: 'string[]', route: type({}) })
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'AirspaceByRoute' })

export type AirspaceByRoute = typeof AirspaceByRouteSchema.infer

export const AirspaceDistanceResponseSchema = type({ found: type(type({})).array() }).configure({
  ref: 'AirspaceDistanceResponse',
})

export type AirspaceDistanceResponse = typeof AirspaceDistanceResponseSchema.infer

export const AirspacePolyResponseSchema = type({ found: type(type({})).array() }).configure({
  ref: 'AirspacePolyResponse',
})

export type AirspacePolyResponse = typeof AirspacePolyResponseSchema.infer

export const AirspaceRouteResponseSchema = type({ found: type(type({})).array() }).configure({
  ref: 'AirspaceRouteResponse',
})

export type AirspaceRouteResponse = typeof AirspaceRouteResponseSchema.infer

export const ValidationErrorSchema = type({
  loc: type('string | number.integer').array(),
  msg: 'string',
  type: 'string',
}).configure({ ref: 'ValidationError' })

export type ValidationError = typeof ValidationErrorSchema.infer

export const HTTPValidationErrorSchema = type({
  'detail?': type(ValidationErrorSchema).array(),
}).configure({ ref: 'HTTPValidationError' })

export type HTTPValidationError = typeof HTTPValidationErrorSchema.infer

export const NOTAMsByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'NOTAMsByDistance' })

export type NOTAMsByDistance = typeof NOTAMsByDistanceSchema.infer

export const NOTAMsByPolygonSchema = type({ poly: type({}) })
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'NOTAMsByPolygon' })

export type NOTAMsByPolygon = typeof NOTAMsByPolygonSchema.infer

export const NOTAMsByRouteSchema = type({ route: type({}) })
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'NOTAMsByRoute' })

export type NOTAMsByRoute = typeof NOTAMsByRouteSchema.infer

export const NOTAMsDistanceResponseSchema = type({ found: type({}) }).configure({
  ref: 'NOTAMsDistanceResponse',
})

export type NOTAMsDistanceResponse = typeof NOTAMsDistanceResponseSchema.infer

export const NOTAMsPolyResponseSchema = type({ found: type({}) }).configure({
  ref: 'NOTAMsPolyResponse',
})

export type NOTAMsPolyResponse = typeof NOTAMsPolyResponseSchema.infer

export const NOTAMsRouteResponseSchema = type({ found: type({}) }).configure({
  ref: 'NOTAMsRouteResponse',
})

export type NOTAMsRouteResponse = typeof NOTAMsRouteResponseSchema.infer

export const ObstacleDistanceResponseSchema = type({ found: type({}) }).configure({
  ref: 'ObstacleDistanceResponse',
})

export type ObstacleDistanceResponse = typeof ObstacleDistanceResponseSchema.infer

export const ObstaclePolyResponseSchema = type({ found: type({}) }).configure({
  ref: 'ObstaclePolyResponse',
})

export type ObstaclePolyResponse = typeof ObstaclePolyResponseSchema.infer

export const ObstacleRouteResponseSchema = type({ found: type({}) }).configure({
  ref: 'ObstacleRouteResponse',
})

export type ObstacleRouteResponse = typeof ObstacleRouteResponseSchema.infer

export const ObstaclesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'ObstaclesByDistance' })

export type ObstaclesByDistance = typeof ObstaclesByDistanceSchema.infer

export const ObstaclesByPolygonSchema = type({ poly: type({}) })
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'ObstaclesByPolygon' })

export type ObstaclesByPolygon = typeof ObstaclesByPolygonSchema.infer

export const ObstaclesByRouteSchema = type({ route: type({}) })
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'ObstaclesByRoute' })

export type ObstaclesByRoute = typeof ObstaclesByRouteSchema.infer

export const SSAByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'SSAByDistance' })

export type SSAByDistance = typeof SSAByDistanceSchema.infer

export const SSAByPolygonSchema = type({ poly: type({}) })
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'SSAByPolygon' })

export type SSAByPolygon = typeof SSAByPolygonSchema.infer

export const SSAByRouteSchema = type({ route: type({}) })
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'SSAByRoute' })

export type SSAByRoute = typeof SSAByRouteSchema.infer

export const SSADistanceResponseSchema = type({ found: type({}) }).configure({
  ref: 'SSADistanceResponse',
})

export type SSADistanceResponse = typeof SSADistanceResponseSchema.infer

export const SSAPolyResponseSchema = type({ found: type({}) }).configure({ ref: 'SSAPolyResponse' })

export type SSAPolyResponse = typeof SSAPolyResponseSchema.infer

export const SSARouteResponseSchema = type({ found: type({}) }).configure({
  ref: 'SSARouteResponse',
})

export type SSARouteResponse = typeof SSARouteResponseSchema.infer

export const UOAsByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'UOAsByDistance' })

export type UOAsByDistance = typeof UOAsByDistanceSchema.infer

export const UOAsByPolygonSchema = type({ poly: type({}) })
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'UOAsByPolygon' })

export type UOAsByPolygon = typeof UOAsByPolygonSchema.infer

export const UOAsByRouteSchema = type({ route: type({}) })
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'UOAsByRoute' })

export type UOAsByRoute = typeof UOAsByRouteSchema.infer

export const UOAsDistanceResponseSchema = type({ found: type({}) }).configure({
  ref: 'UOAsDistanceResponse',
})

export type UOAsDistanceResponse = typeof UOAsDistanceResponseSchema.infer

export const UOAsPolyResponseSchema = type({ found: type({}) }).configure({
  ref: 'UOAsPolyResponse',
})

export type UOAsPolyResponse = typeof UOAsPolyResponseSchema.infer

export const UOAsRouteResponseSchema = type({ found: type({}) }).configure({
  ref: 'UOAsRouteResponse',
})

export type UOAsRouteResponse = typeof UOAsRouteResponseSchema.infer

export const VenueDistanceResponseSchema = type({ found: type({}) }).configure({
  ref: 'VenueDistanceResponse',
})

export type VenueDistanceResponse = typeof VenueDistanceResponseSchema.infer

export const VenuePolyResponseSchema = type({ found: type({}) }).configure({
  ref: 'VenuePolyResponse',
})

export type VenuePolyResponse = typeof VenuePolyResponseSchema.infer

export const VenueRouteResponseSchema = type({ found: type({}) }).configure({
  ref: 'VenueRouteResponse',
})

export type VenueRouteResponse = typeof VenueRouteResponseSchema.infer

export const VenuesByDistanceSchema = type({
  distance: 'number | number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'VenuesByDistance' })

export type VenuesByDistance = typeof VenuesByDistanceSchema.infer

export const VenuesByPolygonSchema = type({ poly: type({}) })
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'VenuesByPolygon' })

export type VenuesByPolygon = typeof VenuesByPolygonSchema.infer

export const VenuesByRouteSchema = type({ route: type({}) })
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'VenuesByRoute' })

export type VenuesByRoute = typeof VenuesByRouteSchema.infer

export const WxByDistanceSchema = type({
  distance: 'number | number.integer',
  hours: 'number.integer',
  latitude: 'number | number.integer',
  longitude: 'number | number.integer',
  wxtypes: 'string[]',
})
  .describe('Geometry-defining arguments for point/distance requests')
  .configure({ ref: 'WxByDistance' })

export type WxByDistance = typeof WxByDistanceSchema.infer

export const WxByPolygonSchema = type({
  hours: 'number.integer',
  poly: type({}),
  wxtypes: 'string[]',
})
  .describe('Geometry-defining arguments for polygon requests')
  .configure({ ref: 'WxByPolygon' })

export type WxByPolygon = typeof WxByPolygonSchema.infer

export const WxByRouteSchema = type({
  hours: 'number.integer',
  route: type({}),
  wxtypes: 'string[]',
})
  .describe('Geometry-defining arguments for along-route requests')
  .configure({ ref: 'WxByRoute' })

export type WxByRoute = typeof WxByRouteSchema.infer

export const WxDistanceResponseSchema = type({ found: type({}) }).configure({
  ref: 'WxDistanceResponse',
})

export type WxDistanceResponse = typeof WxDistanceResponseSchema.infer

export const WxPolyResponseSchema = type({ found: type({}) }).configure({ ref: 'WxPolyResponse' })

export type WxPolyResponse = typeof WxPolyResponseSchema.infer

export const WxRouteResponseSchema = type({ found: type({}) }).configure({ ref: 'WxRouteResponse' })

export type WxRouteResponse = typeof WxRouteResponseSchema.infer

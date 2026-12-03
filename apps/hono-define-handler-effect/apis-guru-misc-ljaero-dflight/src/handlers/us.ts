import { Hono } from 'hono'
import {
  postUsV1AerodromesDistanceQueryHandler,
  postUsV1AerodromesPolygonQueryHandler,
  postUsV1AerodromesRouteQueryHandler,
  postUsV1AirspaceDistanceQueryHandler,
  postUsV1AirspacePolygonQueryHandler,
  postUsV1AirspaceRouteQueryHandler,
  postUsV1ObstaclesDistanceQueryHandler,
  postUsV1ObstaclesPolygonQueryHandler,
  postUsV1ObstaclesRouteQueryHandler,
  postUsV1RestrictionsDistanceQueryHandler,
  postUsV1RestrictionsPolygonQueryHandler,
  postUsV1RestrictionsRouteQueryHandler,
  postUsV1SsaDistanceQueryHandler,
  postUsV1SsaPolygonQueryHandler,
  postUsV1SsaRouteQueryHandler,
  postUsV1UoaDistanceQueryHandler,
  postUsV1UoaPolygonQueryHandler,
  postUsV1UoaRouteQueryHandler,
  postUsV1VenuesDistanceQueryHandler,
  postUsV1VenuesPolygonQueryHandler,
  postUsV1VenuesRouteQueryHandler,
  postUsV1WxForecastDistanceQueryHandler,
  postUsV1WxForecastPolygonQueryHandler,
  postUsV1WxForecastRouteQueryHandler,
} from '../routes'

export const usHandler = new Hono()
  .post(
    '/us/v1/aerodromes/distance-query',
    postUsV1AerodromesDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/aerodromes/polygon-query',
    postUsV1AerodromesPolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/aerodromes/route-query',
    postUsV1AerodromesRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/airspace/distance-query',
    postUsV1AirspaceDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/airspace/polygon-query',
    postUsV1AirspacePolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/airspace/route-query',
    postUsV1AirspaceRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/obstacles/distance-query',
    postUsV1ObstaclesDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/obstacles/polygon-query',
    postUsV1ObstaclesPolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/obstacles/route-query',
    postUsV1ObstaclesRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/restrictions/distance-query',
    postUsV1RestrictionsDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/restrictions/polygon-query',
    postUsV1RestrictionsPolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/restrictions/route-query',
    postUsV1RestrictionsRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/ssa/distance-query',
    postUsV1SsaDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/ssa/polygon-query',
    postUsV1SsaPolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/ssa/route-query',
    postUsV1SsaRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/uoa/distance-query',
    postUsV1UoaDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/uoa/polygon-query',
    postUsV1UoaPolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/uoa/route-query',
    postUsV1UoaRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/venues/distance-query',
    postUsV1VenuesDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/venues/polygon-query',
    postUsV1VenuesPolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/venues/route-query',
    postUsV1VenuesRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/wx-forecast/distance-query',
    postUsV1WxForecastDistanceQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/wx-forecast/polygon-query',
    postUsV1WxForecastPolygonQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/us/v1/wx-forecast/route-query',
    postUsV1WxForecastRouteQueryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )

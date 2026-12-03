import { Hono } from 'hono'
import {
  getV3DeparturesRouteTypeRouteTypeStopStopIdHandler,
  getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdHandler,
  getV3DirectionsRouteRouteIdHandler,
  getV3DirectionsDirectionIdHandler,
  getV3DirectionsDirectionIdRouteTypeRouteTypeHandler,
  getV3DisruptionsHandler,
  getV3DisruptionsModesHandler,
  getV3DisruptionsRouteRouteIdHandler,
  getV3DisruptionsRouteRouteIdStopStopIdHandler,
  getV3DisruptionsStopStopIdHandler,
  getV3DisruptionsDisruptionIdHandler,
  getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneHandler,
  getV3OutletsHandler,
  getV3OutletsLocationLatitudeLongitudeHandler,
  getV3PatternRunRunRefRouteTypeRouteTypeHandler,
  getV3RouteTypesHandler,
  getV3RoutesHandler,
  getV3RoutesRouteIdHandler,
  getV3RunsRouteRouteIdHandler,
  getV3RunsRouteRouteIdRouteTypeRouteTypeHandler,
  getV3RunsRunRefHandler,
  getV3RunsRunRefRouteTypeRouteTypeHandler,
  getV3SearchSearchTermHandler,
  getV3StopsLocationLatitudeLongitudeHandler,
  getV3StopsRouteRouteIdRouteTypeRouteTypeHandler,
  getV3StopsStopIdRouteTypeRouteTypeHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id',
    getV3DeparturesRouteTypeRouteTypeStopStopIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id/route/:route_id',
    getV3DeparturesRouteTypeRouteTypeStopStopIdRouteRouteIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v3/directions/route/:route_id',
    getV3DirectionsRouteRouteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/directions/:direction_id',
    getV3DirectionsDirectionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/directions/:direction_id/route_type/:route_type',
    getV3DirectionsDirectionIdRouteTypeRouteTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/disruptions',
    getV3DisruptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/disruptions/modes',
    getV3DisruptionsModesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/disruptions/route/:route_id',
    getV3DisruptionsRouteRouteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/disruptions/route/:route_id/stop/:stop_id',
    getV3DisruptionsRouteRouteIdStopStopIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/disruptions/stop/:stop_id',
    getV3DisruptionsStopStopIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/disruptions/:disruption_id',
    getV3DisruptionsDisruptionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/fare_estimate/min_zone/:minZone/max_zone/:maxZone',
    getV3FareEstimateMinZoneMinZoneMaxZoneMaxZoneHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/outlets',
    getV3OutletsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/outlets/location/:latitude,:longitude',
    getV3OutletsLocationLatitudeLongitudeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/pattern/run/:run_ref/route_type/:route_type',
    getV3PatternRunRunRefRouteTypeRouteTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/route_types',
    getV3RouteTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/routes',
    getV3RoutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/routes/:route_id',
    getV3RoutesRouteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/runs/route/:route_id',
    getV3RunsRouteRouteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/runs/route/:route_id/route_type/:route_type',
    getV3RunsRouteRouteIdRouteTypeRouteTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/runs/:run_ref',
    getV3RunsRunRefHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/runs/:run_ref/route_type/:route_type',
    getV3RunsRunRefRouteTypeRouteTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/search/:search_term',
    getV3SearchSearchTermHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stops/location/:latitude,:longitude',
    getV3StopsLocationLatitudeLongitudeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stops/route/:route_id/route_type/:route_type',
    getV3StopsRouteRouteIdRouteTypeRouteTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/stops/:stop_id/route_type/:route_type',
    getV3StopsStopIdRouteTypeRouteTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )

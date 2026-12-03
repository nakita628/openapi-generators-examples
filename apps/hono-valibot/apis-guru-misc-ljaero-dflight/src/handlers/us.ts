import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AerodromesByDistanceSchema,
  AerodromesByPolygonSchema,
  AerodromesByRouteSchema,
  AirspaceByDistanceSchema,
  AirspaceByPolygonSchema,
  AirspaceByRouteSchema,
  NOTAMsByDistanceSchema,
  NOTAMsByPolygonSchema,
  NOTAMsByRouteSchema,
  ObstaclesByDistanceSchema,
  ObstaclesByPolygonSchema,
  ObstaclesByRouteSchema,
  SSAByDistanceSchema,
  SSAByPolygonSchema,
  SSAByRouteSchema,
  UOAsByDistanceSchema,
  UOAsByPolygonSchema,
  UOAsByRouteSchema,
  VenuesByDistanceSchema,
  VenuesByPolygonSchema,
  VenuesByRouteSchema,
  WxByDistanceSchema,
  WxByPolygonSchema,
  WxByRouteSchema,
} from '../components'

export const usHandler = new Hono()
  .post(
    '/us/v1/aerodromes/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', AerodromesByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', AerodromesByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', AerodromesByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', AirspaceByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', AirspaceByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', AirspaceByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', ObstaclesByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', ObstaclesByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', ObstaclesByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', NOTAMsByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', NOTAMsByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', NOTAMsByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', SSAByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', SSAByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', SSAByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', UOAsByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', UOAsByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', UOAsByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', VenuesByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', VenuesByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', VenuesByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/distance-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', WxByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/polygon-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', WxByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/route-query',
    sValidator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    sValidator('json', WxByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )

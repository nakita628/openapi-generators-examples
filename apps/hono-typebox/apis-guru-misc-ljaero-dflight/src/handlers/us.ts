import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', AerodromesByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', AerodromesByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', AerodromesByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/distance-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', AirspaceByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', AirspaceByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', AirspaceByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/distance-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', ObstaclesByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', ObstaclesByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', ObstaclesByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/distance-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', NOTAMsByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', NOTAMsByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', NOTAMsByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/distance-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', SSAByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', SSAByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', SSAByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/distance-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', UOAsByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', UOAsByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', UOAsByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/distance-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', VenuesByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', VenuesByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', VenuesByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/distance-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', WxByDistanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/polygon-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', WxByPolygonSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/route-query',
    tbValidator('header', Type.Object({ 'x-api-key': Type.Optional(Type.String()) })),
    tbValidator('json', WxByRouteSchema),
    (c) => { throw new Error('Not implemented') },
  )

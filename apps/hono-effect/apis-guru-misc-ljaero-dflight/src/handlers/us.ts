import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AerodromesByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AerodromesByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AerodromesByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/distance-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AirspaceByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AirspaceByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AirspaceByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/distance-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ObstaclesByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ObstaclesByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ObstaclesByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/distance-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NOTAMsByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NOTAMsByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(NOTAMsByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/distance-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SSAByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SSAByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SSAByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/distance-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UOAsByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UOAsByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UOAsByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/distance-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VenuesByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VenuesByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VenuesByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/distance-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/polygon-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/route-query',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WxByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )

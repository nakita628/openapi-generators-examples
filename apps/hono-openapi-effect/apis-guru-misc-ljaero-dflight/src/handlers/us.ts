import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AerodromeDistanceResponseSchema,
  AerodromePolyResponseSchema,
  AerodromeRouteResponseSchema,
  AerodromesByDistanceSchema,
  AerodromesByPolygonSchema,
  AerodromesByRouteSchema,
  AirspaceByDistanceSchema,
  AirspaceByPolygonSchema,
  AirspaceByRouteSchema,
  AirspaceDistanceResponseSchema,
  AirspacePolyResponseSchema,
  AirspaceRouteResponseSchema,
  HTTPValidationErrorSchema,
  NOTAMsByDistanceSchema,
  NOTAMsByPolygonSchema,
  NOTAMsByRouteSchema,
  NOTAMsDistanceResponseSchema,
  NOTAMsPolyResponseSchema,
  NOTAMsRouteResponseSchema,
  ObstacleDistanceResponseSchema,
  ObstaclePolyResponseSchema,
  ObstacleRouteResponseSchema,
  ObstaclesByDistanceSchema,
  ObstaclesByPolygonSchema,
  ObstaclesByRouteSchema,
  SSAByDistanceSchema,
  SSAByPolygonSchema,
  SSAByRouteSchema,
  SSADistanceResponseSchema,
  SSAPolyResponseSchema,
  SSARouteResponseSchema,
  UOAsByDistanceSchema,
  UOAsByPolygonSchema,
  UOAsByRouteSchema,
  UOAsDistanceResponseSchema,
  UOAsPolyResponseSchema,
  UOAsRouteResponseSchema,
  VenueDistanceResponseSchema,
  VenuePolyResponseSchema,
  VenueRouteResponseSchema,
  VenuesByDistanceSchema,
  VenuesByPolygonSchema,
  VenuesByRouteSchema,
  WxByDistanceSchema,
  WxByPolygonSchema,
  WxByRouteSchema,
  WxDistanceResponseSchema,
  WxPolyResponseSchema,
  WxRouteResponseSchema,
} from '../components'

export const usHandler = new Hono()
  .post(
    '/us/v1/aerodromes/distance-query',
    describeRoute({
      description:
        'Retrieve aerodromes within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
      operationId: 'aerodromes_by_distance_us_v1_aerodromes_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AerodromeDistanceResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each aerodrome found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve aerodromes within given distance of location.',
      tags: ['Aerodromes'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AerodromesByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/polygon-query',
    describeRoute({
      description:
        'Retrieve aerodromes located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
      operationId: 'aerodromes_by_poly_us_v1_aerodromes_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AerodromePolyResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each aerodrome found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve aerodromes located within given area.',
      tags: ['Aerodromes'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AerodromesByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/aerodromes/route-query',
    describeRoute({
      description:
        'Retrieve aerodromes found along a route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
      operationId: 'aerodromes_by_route_us_v1_aerodromes_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AerodromeRouteResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each aerodrome found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve aerodromes found along a route.',
      tags: ['Aerodromes'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AerodromesByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/distance-query',
    describeRoute({
      description:
        "Retrieve selected types of airspace existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
      operationId: 'asp_by_distance_us_v1_airspace_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AirspaceDistanceResponseSchema)),
            },
          },
          description:
            'A list of GeoJSON FeatureCollections, one for each Airspace type requested.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary:
        'Retrieve all requested types of airspace located within given distance of location.',
      tags: ['Airspace'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AirspaceByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/polygon-query',
    describeRoute({
      description:
        "Retrieve selected types of airspace located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
      operationId: 'asp_by_poly_us_v1_airspace_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AirspacePolyResponseSchema)),
            },
          },
          description:
            'A list of GeoJSON FeatureCollections, one for each Airspace type requested.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all requested types of airspace located within given GeoJSON Polygon.',
      tags: ['Airspace'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AirspaceByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/airspace/route-query',
    describeRoute({
      description:
        "Retrieve selected types of airspace traversed by route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
      operationId: 'asp_by_route_us_v1_airspace_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AirspaceRouteResponseSchema)),
            },
          },
          description:
            'A list of GeoJSON FeatureCollections, one for each Airspace type requested.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all requested types of airspace traversed by route.',
      tags: ['Airspace'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AirspaceByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/distance-query',
    describeRoute({
      description:
        'Retrieve obstacles within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'obstacles_by_distance_us_v1_obstacles_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObstacleDistanceResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each obstacle found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve obstacles within given distance of location.',
      tags: ['Surface Obstacles'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ObstaclesByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/polygon-query',
    describeRoute({
      description:
        'Retrieve obstacles located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'obstacles_by_poly_us_v1_obstacles_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObstaclePolyResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each obstacle found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve obstacles located within given area.',
      tags: ['Surface Obstacles'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ObstaclesByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/obstacles/route-query',
    describeRoute({
      description:
        'Retrieve obstacles found along a route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'obstacles_by_route_us_v1_obstacles_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ObstacleRouteResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each obstacle found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve obstacles found along a route.',
      tags: ['Surface Obstacles'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ObstaclesByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/distance-query',
    describeRoute({
      description:
        'Retrieve Flight Restrictions applicable within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'tfr_by_distance_us_v1_restrictions_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NOTAMsDistanceResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each restriction.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve flight restrictions applicable within given distance of location.',
      tags: ['Flight Restrictions'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(NOTAMsByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/polygon-query',
    describeRoute({
      description:
        'Retrieve Flight Restrictions located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'tfr_by_poly_us_v1_restrictions_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NOTAMsPolyResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each restriction.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve flight restrictions applicable within given area.',
      tags: ['Flight Restrictions'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(NOTAMsByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/restrictions/route-query',
    describeRoute({
      description:
        'Retrieve Flight Restrictions applicable along your route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'tfr_by_route_us_v1_restrictions_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NOTAMsRouteResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each restriction.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve flight restrictions applicable along route.',
      tags: ['Flight Restrictions'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(NOTAMsByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/distance-query',
    describeRoute({
      description:
        'Retrieve special security areas existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'ssa_by_distance_us_v1_ssa_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSADistanceResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each area found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all special security areas located within given distance of location.',
      tags: ['Special Security Areas'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SSAByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/polygon-query',
    describeRoute({
      description:
        'Retrieve all special security areas located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'ssa_by_poly_us_v1_ssa_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSAPolyResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each area found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all special security areas located within given GeoJSON Polygon.',
      tags: ['Special Security Areas'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SSAByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/ssa/route-query',
    describeRoute({
      description:
        'Retrieve all special security areas intersected by route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'ssa_by_route_us_v1_ssa_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SSARouteResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each area found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all special security areas traversed by route.',
      tags: ['Special Security Areas'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SSAByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/distance-query',
    describeRoute({
      description:
        'Retrieve UAS Operating Areas (UOAs) found within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'uoa_by_distance_us_v1_uoa_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UOAsDistanceResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each UOA.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve UAS Operating Areas (UOAs) found within given distance of location.',
      tags: ['UAS Operating Areas'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UOAsByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/polygon-query',
    describeRoute({
      description:
        'Retrieve UAS Operating Areas (UOAs) found within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'uoa_by_poly_us_v1_uoa_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UOAsPolyResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each UOA.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve UAS Operating Areas (UOAs) found within given area.',
      tags: ['UAS Operating Areas'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UOAsByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/uoa/route-query',
    describeRoute({
      description:
        'Retrieve UAS Operating Areas (UOAs) found along your route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'uoa_by_route_us_v1_uoa_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UOAsRouteResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each UOA.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve UAS Operating Areas (UOAs) found along route.',
      tags: ['UAS Operating Areas'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(UOAsByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/distance-query',
    describeRoute({
      description:
        'Retrieve venues existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'ven_by_distance_us_v1_venues_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VenueDistanceResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each venue found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all restricted public venues located within given distance of location.',
      tags: ['Restricted Public Venues'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(VenuesByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/polygon-query',
    describeRoute({
      description:
        'Retrieve all restricted public venues located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'ven_by_poly_us_v1_venues_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VenuePolyResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each venue found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all restricted public venues located within given GeoJSON Polygon.',
      tags: ['Restricted Public Venues'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(VenuesByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/venues/route-query',
    describeRoute({
      description:
        'Retrieve all restricted public venues intersected by route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'ven_by_route_us_v1_venues_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VenueRouteResponseSchema)),
            },
          },
          description: 'A GeoJSON FeatureCollection, one Feature for each venue found.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary: 'Retrieve all restricted public venues traversed by route.',
      tags: ['Restricted Public Venues'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(VenuesByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/distance-query',
    describeRoute({
      description:
        'Retrieve forecast values for selected weather elements and time period. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
      operationId: 'wx_by_distance_us_v1_wx_forecast_distance_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WxDistanceResponseSchema)),
            },
          },
          description:
            'A GeoJSON FeatureCollection with one Feature for each forecast location found within requested area.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary:
        'Retrieve forecast values within given distance of location for all requested weather elements and time periods.',
      tags: ['Weather'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(WxByDistanceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/polygon-query',
    describeRoute({
      description:
        'Retrieve forecast values located within given area for requested weather elements and time period. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
      operationId: 'wx_by_poly_us_v1_wx_forecast_polygon_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WxPolyResponseSchema)),
            },
          },
          description:
            'A GeoJSON FeatureCollection with one Feature for each forecast location found within requested area.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary:
        'Retrieve forecast values within given GeoJSON polygon for all requested weather elements and time periods.',
      tags: ['Weather'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(WxByPolygonSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/us/v1/wx-forecast/route-query',
    describeRoute({
      description:
        'Retrieve forecast values along route for requested weather elements and time period. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
      operationId: 'wx_by_route_us_v1_wx_forecast_route_query_post',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WxRouteResponseSchema)),
            },
          },
          description:
            'A GeoJSON FeatureCollection with one Feature for each forecast location found within requested area.',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
          description: 'Validation Error',
        },
      },
      summary:
        'Retrieve forecast values along a route for all requested weather elements and time periods.',
      tags: ['Weather'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(WxByRouteSchema)),
    (c) => { throw new Error('Not implemented') },
  )

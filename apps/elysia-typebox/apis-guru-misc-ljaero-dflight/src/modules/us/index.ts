import { Elysia } from 'elysia'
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
  ValidationErrorSchema,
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
} from '../../components/schemas'
import { UsModel } from './model'

export const us = new Elysia()
  .model({
    AerodromeDistanceResponse: AerodromeDistanceResponseSchema,
    AerodromePolyResponse: AerodromePolyResponseSchema,
    AerodromeRouteResponse: AerodromeRouteResponseSchema,
    AerodromesByDistance: AerodromesByDistanceSchema,
    AerodromesByPolygon: AerodromesByPolygonSchema,
    AerodromesByRoute: AerodromesByRouteSchema,
    AirspaceByDistance: AirspaceByDistanceSchema,
    AirspaceByPolygon: AirspaceByPolygonSchema,
    AirspaceByRoute: AirspaceByRouteSchema,
    AirspaceDistanceResponse: AirspaceDistanceResponseSchema,
    AirspacePolyResponse: AirspacePolyResponseSchema,
    AirspaceRouteResponse: AirspaceRouteResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    NOTAMsByDistance: NOTAMsByDistanceSchema,
    NOTAMsByPolygon: NOTAMsByPolygonSchema,
    NOTAMsByRoute: NOTAMsByRouteSchema,
    NOTAMsDistanceResponse: NOTAMsDistanceResponseSchema,
    NOTAMsPolyResponse: NOTAMsPolyResponseSchema,
    NOTAMsRouteResponse: NOTAMsRouteResponseSchema,
    ObstacleDistanceResponse: ObstacleDistanceResponseSchema,
    ObstaclePolyResponse: ObstaclePolyResponseSchema,
    ObstacleRouteResponse: ObstacleRouteResponseSchema,
    ObstaclesByDistance: ObstaclesByDistanceSchema,
    ObstaclesByPolygon: ObstaclesByPolygonSchema,
    ObstaclesByRoute: ObstaclesByRouteSchema,
    SSAByDistance: SSAByDistanceSchema,
    SSAByPolygon: SSAByPolygonSchema,
    SSAByRoute: SSAByRouteSchema,
    SSADistanceResponse: SSADistanceResponseSchema,
    SSAPolyResponse: SSAPolyResponseSchema,
    SSARouteResponse: SSARouteResponseSchema,
    UOAsByDistance: UOAsByDistanceSchema,
    UOAsByPolygon: UOAsByPolygonSchema,
    UOAsByRoute: UOAsByRouteSchema,
    UOAsDistanceResponse: UOAsDistanceResponseSchema,
    UOAsPolyResponse: UOAsPolyResponseSchema,
    UOAsRouteResponse: UOAsRouteResponseSchema,
    ValidationError: ValidationErrorSchema,
    VenueDistanceResponse: VenueDistanceResponseSchema,
    VenuePolyResponse: VenuePolyResponseSchema,
    VenueRouteResponse: VenueRouteResponseSchema,
    VenuesByDistance: VenuesByDistanceSchema,
    VenuesByPolygon: VenuesByPolygonSchema,
    VenuesByRoute: VenuesByRouteSchema,
    WxByDistance: WxByDistanceSchema,
    WxByPolygon: WxByPolygonSchema,
    WxByRoute: WxByRouteSchema,
    WxDistanceResponse: WxDistanceResponseSchema,
    WxPolyResponse: WxPolyResponseSchema,
    WxRouteResponse: WxRouteResponseSchema,
  })
  .post('/us/v1/aerodromes/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.aerodromes_by_distance_us_v1_aerodromes_distance_query_postHeaders,
    body: 'AerodromesByDistance',
    response: { 200: 'AerodromeDistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Aerodromes'],
      summary: 'Retrieve aerodromes within given distance of location.',
      description:
        'Retrieve aerodromes within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
      operationId: 'aerodromes_by_distance_us_v1_aerodromes_distance_query_post',
    },
  })
  .post('/us/v1/aerodromes/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.aerodromes_by_poly_us_v1_aerodromes_polygon_query_postHeaders,
    body: 'AerodromesByPolygon',
    response: { 200: 'AerodromePolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Aerodromes'],
      summary: 'Retrieve aerodromes located within given area.',
      description:
        'Retrieve aerodromes located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
      operationId: 'aerodromes_by_poly_us_v1_aerodromes_polygon_query_post',
    },
  })
  .post('/us/v1/aerodromes/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.aerodromes_by_route_us_v1_aerodromes_route_query_postHeaders,
    body: 'AerodromesByRoute',
    response: { 200: 'AerodromeRouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Aerodromes'],
      summary: 'Retrieve aerodromes found along a route.',
      description:
        'Retrieve aerodromes found along a route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n\nSuccessful requests return a GeoJSON FeatureCollection, with a separate Feature for each\nAerodrome found. All Features will include properties for the facility name, ident,\ntype, and operational status.',
      operationId: 'aerodromes_by_route_us_v1_aerodromes_route_query_post',
    },
  })
  .post('/us/v1/airspace/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.asp_by_distance_us_v1_airspace_distance_query_postHeaders,
    body: 'AirspaceByDistance',
    response: { 200: 'AirspaceDistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Airspace'],
      summary:
        'Retrieve all requested types of airspace located within given distance of location.',
      description:
        "Retrieve selected types of airspace existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
      operationId: 'asp_by_distance_us_v1_airspace_distance_query_post',
    },
  })
  .post('/us/v1/airspace/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.asp_by_poly_us_v1_airspace_polygon_query_postHeaders,
    body: 'AirspaceByPolygon',
    response: { 200: 'AirspacePolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Airspace'],
      summary: 'Retrieve all requested types of airspace located within given GeoJSON Polygon.',
      description:
        "Retrieve selected types of airspace located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
      operationId: 'asp_by_poly_us_v1_airspace_polygon_query_post',
    },
  })
  .post('/us/v1/airspace/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.asp_by_route_us_v1_airspace_route_query_postHeaders,
    body: 'AirspaceByRoute',
    response: { 200: 'AirspaceRouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Airspace'],
      summary: 'Retrieve all requested types of airspace traversed by route.',
      description:
        "Retrieve selected types of airspace traversed by route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n* asptypes:  list of one or more airspace types you wish to retrieve. Allowed values are 'CAS', 'SUA', 'MAA', and 'MTR'.\n\nSuccessful requests return a list of GeoJSON FeatureCollections, one for each Airspace type indicated in the request. Within each feature collection, there will be a separate Feature for each Airspace instance found. All Features will include a property indicating the *airspace_type*. Additional properties for each *airspace_type* are as follows:\n* CAS (Controlled Airspace)\n    - *name*\n    - *cas_class*: B, C, D, or E2\n    - *floor*: integer value in ft MSL\n    - *ceiling*: integer value in ft MSL\n    - *lannc*: true/false indicating whether or not authorization for this airspace may be obtained via LAANC\n* SUA (Special Use Airspace)\n    - *name*\n    - *sua_type*: AA = Alert Area, MOA = Military Operations Area, NSA = National Security Area, PA = Prohibited Area, RA = Restricted Area, WA = Warning Area\n    - *floor*: lower limit of the airspace\n    - *floor_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *floor_ref*: reference level used for the numeric floor value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n    - *ceiling*: upper limit of the airspace\n    - *ceiling_uom*: unit of measure used for the numeric floor value: FT (feet) or FL (flight level)\n    - *ceiling_ref*: reference level used for the numeric ceiling value: AGL, MSL, or STD (standard atmosphere, used for flight level values)\n* MAA (Miscellaneous Activity Area)\n    - *name*\n    - *maa_type*: one of the following - ULTRALIGHT, PARACHUTE JUMP AREA, AEROBATIC PRACTICE, GLIDER, HANG GLIDER, SPACE LAUNCH ACTIVITY\n    - *use_times*: textual description of days/times when activity in the area should be expected\n* MTR (Military Training Route)\n    - *name*\n    - *use_times*: textual description of days/times when MTR is active/hot\n    - *terrain_following*: boolean value indicating whether terrain following activity occurs on the route\n    - *max_extent_nm*: maximum distance that aircraft can deviate from route centerline",
      operationId: 'asp_by_route_us_v1_airspace_route_query_post',
    },
  })
  .post('/us/v1/obstacles/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.obstacles_by_distance_us_v1_obstacles_distance_query_postHeaders,
    body: 'ObstaclesByDistance',
    response: { 200: 'ObstacleDistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Surface Obstacles'],
      summary: 'Retrieve obstacles within given distance of location.',
      description:
        'Retrieve obstacles within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'obstacles_by_distance_us_v1_obstacles_distance_query_post',
    },
  })
  .post('/us/v1/obstacles/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.obstacles_by_poly_us_v1_obstacles_polygon_query_postHeaders,
    body: 'ObstaclesByPolygon',
    response: { 200: 'ObstaclePolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Surface Obstacles'],
      summary: 'Retrieve obstacles located within given area.',
      description:
        'Retrieve obstacles located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'obstacles_by_poly_us_v1_obstacles_polygon_query_post',
    },
  })
  .post('/us/v1/obstacles/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.obstacles_by_route_us_v1_obstacles_route_query_postHeaders,
    body: 'ObstaclesByRoute',
    response: { 200: 'ObstacleRouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Surface Obstacles'],
      summary: 'Retrieve obstacles found along a route.',
      description:
        'Retrieve obstacles found along a route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'obstacles_by_route_us_v1_obstacles_route_query_post',
    },
  })
  .post('/us/v1/restrictions/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.tfr_by_distance_us_v1_restrictions_distance_query_postHeaders,
    body: 'NOTAMsByDistance',
    response: { 200: 'NOTAMsDistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flight Restrictions'],
      summary: 'Retrieve flight restrictions applicable within given distance of location.',
      description:
        'Retrieve Flight Restrictions applicable within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'tfr_by_distance_us_v1_restrictions_distance_query_post',
    },
  })
  .post('/us/v1/restrictions/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.tfr_by_poly_us_v1_restrictions_polygon_query_postHeaders,
    body: 'NOTAMsByPolygon',
    response: { 200: 'NOTAMsPolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flight Restrictions'],
      summary: 'Retrieve flight restrictions applicable within given area.',
      description:
        'Retrieve Flight Restrictions located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'tfr_by_poly_us_v1_restrictions_polygon_query_post',
    },
  })
  .post('/us/v1/restrictions/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.tfr_by_route_us_v1_restrictions_route_query_postHeaders,
    body: 'NOTAMsByRoute',
    response: { 200: 'NOTAMsRouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Flight Restrictions'],
      summary: 'Retrieve flight restrictions applicable along route.',
      description:
        'Retrieve Flight Restrictions applicable along your route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'tfr_by_route_us_v1_restrictions_route_query_post',
    },
  })
  .post('/us/v1/ssa/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.ssa_by_distance_us_v1_ssa_distance_query_postHeaders,
    body: 'SSAByDistance',
    response: { 200: 'SSADistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Special Security Areas'],
      summary: 'Retrieve all special security areas located within given distance of location.',
      description:
        'Retrieve special security areas existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'ssa_by_distance_us_v1_ssa_distance_query_post',
    },
  })
  .post('/us/v1/ssa/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.ssa_by_poly_us_v1_ssa_polygon_query_postHeaders,
    body: 'SSAByPolygon',
    response: { 200: 'SSAPolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Special Security Areas'],
      summary: 'Retrieve all special security areas located within given GeoJSON Polygon.',
      description:
        'Retrieve all special security areas located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'ssa_by_poly_us_v1_ssa_polygon_query_post',
    },
  })
  .post('/us/v1/ssa/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.ssa_by_route_us_v1_ssa_route_query_postHeaders,
    body: 'SSAByRoute',
    response: { 200: 'SSARouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Special Security Areas'],
      summary: 'Retrieve all special security areas traversed by route.',
      description:
        'Retrieve all special security areas intersected by route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'ssa_by_route_us_v1_ssa_route_query_post',
    },
  })
  .post('/us/v1/uoa/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.uoa_by_distance_us_v1_uoa_distance_query_postHeaders,
    body: 'UOAsByDistance',
    response: { 200: 'UOAsDistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['UAS Operating Areas'],
      summary: 'Retrieve UAS Operating Areas (UOAs) found within given distance of location.',
      description:
        'Retrieve UAS Operating Areas (UOAs) found within given distance of a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'uoa_by_distance_us_v1_uoa_distance_query_post',
    },
  })
  .post('/us/v1/uoa/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.uoa_by_poly_us_v1_uoa_polygon_query_postHeaders,
    body: 'UOAsByPolygon',
    response: { 200: 'UOAsPolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['UAS Operating Areas'],
      summary: 'Retrieve UAS Operating Areas (UOAs) found within given area.',
      description:
        'Retrieve UAS Operating Areas (UOAs) found within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'uoa_by_poly_us_v1_uoa_polygon_query_post',
    },
  })
  .post('/us/v1/uoa/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.uoa_by_route_us_v1_uoa_route_query_postHeaders,
    body: 'UOAsByRoute',
    response: { 200: 'UOAsRouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['UAS Operating Areas'],
      summary: 'Retrieve UAS Operating Areas (UOAs) found along route.',
      description:
        'Retrieve UAS Operating Areas (UOAs) found along your route. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'uoa_by_route_us_v1_uoa_route_query_post',
    },
  })
  .post('/us/v1/venues/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.ven_by_distance_us_v1_venues_distance_query_postHeaders,
    body: 'VenuesByDistance',
    response: { 200: 'VenueDistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Restricted Public Venues'],
      summary: 'Retrieve all restricted public venues located within given distance of location.',
      description:
        'Retrieve venues existing within given distance from a point. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)',
      operationId: 'ven_by_distance_us_v1_venues_distance_query_post',
    },
  })
  .post('/us/v1/venues/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.ven_by_poly_us_v1_venues_polygon_query_postHeaders,
    body: 'VenuesByPolygon',
    response: { 200: 'VenuePolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Restricted Public Venues'],
      summary: 'Retrieve all restricted public venues located within given GeoJSON Polygon.',
      description:
        'Retrieve all restricted public venues located within given area. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.',
      operationId: 'ven_by_poly_us_v1_venues_polygon_query_post',
    },
  })
  .post('/us/v1/venues/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.ven_by_route_us_v1_venues_route_query_postHeaders,
    body: 'VenuesByRoute',
    response: { 200: 'VenueRouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Restricted Public Venues'],
      summary: 'Retrieve all restricted public venues traversed by route.',
      description:
        'Retrieve all restricted public venues intersected by route. Request body parameters are:\n* route: [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.',
      operationId: 'ven_by_route_us_v1_venues_route_query_post',
    },
  })
  .post('/us/v1/wx-forecast/distance-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.wx_by_distance_us_v1_wx_forecast_distance_query_postHeaders,
    body: 'WxByDistance',
    response: { 200: 'WxDistanceResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Weather'],
      summary:
        'Retrieve forecast values within given distance of location for all requested weather elements and time periods.',
      description:
        'Retrieve forecast values for selected weather elements and time period. Request body parameters are:\n* latitude:  WGS84 latitude coordinate of your selected point, in decimal degrees\n* longitude:  WGS84 longitude coordinate of your selected point, in decimal degrees\n* distance:  distance in meters (max allowed value is 25000)\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
      operationId: 'wx_by_distance_us_v1_wx_forecast_distance_query_post',
    },
  })
  .post('/us/v1/wx-forecast/polygon-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.wx_by_poly_us_v1_wx_forecast_polygon_query_postHeaders,
    body: 'WxByPolygon',
    response: { 200: 'WxPolyResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Weather'],
      summary:
        'Retrieve forecast values within given GeoJSON polygon for all requested weather elements and time periods.',
      description:
        'Retrieve forecast values located within given area for requested weather elements and time period. Request body parameters are:\n* poly:  [GeoJSON Polygon](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the area. Max allowed area is 1000 km^2.\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
      operationId: 'wx_by_poly_us_v1_wx_forecast_polygon_query_post',
    },
  })
  .post('/us/v1/wx-forecast/route-query', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UsModel.wx_by_route_us_v1_wx_forecast_route_query_postHeaders,
    body: 'WxByRoute',
    response: { 200: 'WxRouteResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Weather'],
      summary:
        'Retrieve forecast values along a route for all requested weather elements and time periods.',
      description:
        'Retrieve forecast values along route for requested weather elements and time period. Request body parameters are:\n* route:  [GeoJSON Linestring](https://www.rfc-editor.org/rfc/rfc7946.html#appendix-A) defining the route. Max allowed length is 50 km.\n* wxtypes:  list of one or more weather forecast elements you wish to retrieve. Allowed values are "CIG", "DEWPT", "SKY", "TEMP", "VIS", "WINDDIR", "WINDGUST", "WINDSPEED".\n* hours:  number of hourly forecasts to return (1-24). For current hour only you should enter value of 1. To also retrieve values for each of the next n hours, enter n.\n\n\nThe response will consist of a GeoJSON FeatureCollection with one Feature for each forecast location found within requested area,\nproperties of which will include an ordered list of forecast values for each requested weather element, for each requested hour. Units for each element are as follows:\n* CIG: meters AGL\n* DEWPT: degrees Celsius\n* SKY: % cloud cover\n* TEMP: degrees Celsius\n* VIS: meters\n* WINDDIR: degrees true\n* WINDGUST: meters/sec\n* WINDSPEED: meters/sec',
      operationId: 'wx_by_route_us_v1_wx_forecast_route_query_post',
    },
  })

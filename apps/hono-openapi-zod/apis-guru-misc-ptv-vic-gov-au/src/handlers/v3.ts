import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  V3DeparturesResponseSchema,
  V3DirectionsResponseSchema,
  V3DisruptionModesResponseSchema,
  V3DisruptionResponseSchema,
  V3DisruptionsResponseSchema,
  V3ErrorResponseSchema,
  V3FareEstimateResponseSchema,
  V3OutletGeolocationResponseSchema,
  V3OutletResponseSchema,
  V3RouteResponseSchema,
  V3RouteTypesResponseSchema,
  V3RunResponseSchema,
  V3RunsResponseSchema,
  V3SearchResultSchema,
  V3StopResponseSchema,
  V3StoppingPatternSchema,
  V3StopsByDistanceResponseSchema,
  V3StopsOnRouteResponseSchema,
} from '../components'

export const v3Handler = new Hono()
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id',
    describeRoute({
      deprecated: false,
      operationId: 'Departures_GetForStop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DeparturesResponseSchema) },
            'text/html': { schema: resolver(V3DeparturesResponseSchema) },
            'text/json': { schema: resolver(V3DeparturesResponseSchema) },
          },
          description:
            'Service departures from the specified stop for all routes of the specified route type; departures are timetabled and real-time (if applicable).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View departures for all routes from a stop',
      tags: ['Departures'],
    }),
    validator(
      'param',
      z.object({
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        platform_numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_cancelled: z.stringbool().exactOptional(),
        look_backwards: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'All',
                'Stop',
                'Route',
                'Run',
                'Direction',
                'Disruption',
                'VehicleDescriptor',
                'VehiclePosition',
                'None',
              ]),
            ),
          )
          .exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id/route/:route_id',
    describeRoute({
      deprecated: false,
      operationId: 'Departures_GetForStopAndRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DeparturesResponseSchema) },
            'text/html': { schema: resolver(V3DeparturesResponseSchema) },
            'text/json': { schema: resolver(V3DeparturesResponseSchema) },
          },
          description:
            'Service departures from the specified stop for the specified route (and route type); departures are timetabled and real-time (if applicable).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View departures for a specific route from a stop',
      tags: ['Departures'],
    }),
    validator(
      'param',
      z.object({
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_id: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        include_cancelled: z.stringbool().exactOptional(),
        look_backwards: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'All',
                'Stop',
                'Route',
                'Run',
                'Direction',
                'Disruption',
                'VehicleDescriptor',
                'VehiclePosition',
                'None',
              ]),
            ),
          )
          .exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/directions/route/:route_id',
    describeRoute({
      deprecated: false,
      operationId: 'Directions_ForRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DirectionsResponseSchema) },
            'text/html': { schema: resolver(V3DirectionsResponseSchema) },
            'text/json': { schema: resolver(V3DirectionsResponseSchema) },
          },
          description: 'The directions that a specified route travels in.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View directions that a route travels in',
      tags: ['Directions'],
    }),
    validator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/directions/:direction_id',
    describeRoute({
      deprecated: false,
      operationId: 'Directions_ForDirection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DirectionsResponseSchema) },
            'text/html': { schema: resolver(V3DirectionsResponseSchema) },
            'text/json': { schema: resolver(V3DirectionsResponseSchema) },
          },
          description: 'All routes that travel in the specified direction.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all routes for a direction of travel',
      tags: ['Directions'],
    }),
    validator(
      'param',
      z.object({
        direction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/directions/:direction_id/route_type/:route_type',
    describeRoute({
      deprecated: false,
      operationId: 'Directions_ForDirectionAndType',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DirectionsResponseSchema) },
            'text/html': { schema: resolver(V3DirectionsResponseSchema) },
            'text/json': { schema: resolver(V3DirectionsResponseSchema) },
          },
          description:
            'All routes of the specified route type that travel in the specified direction.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all routes of a particular type for a direction of travel',
      tags: ['Directions'],
    }),
    validator(
      'param',
      z.object({
        direction_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions',
    describeRoute({
      deprecated: false,
      operationId: 'Disruptions_GetAllDisruptions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/html': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/json': { schema: resolver(V3DisruptionsResponseSchema) },
          },
          description: 'All disruption information for all route types.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for all route types',
      tags: ['Disruptions'],
    }),
    validator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        disruption_modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(7),
                  z.literal(8),
                  z.literal(9),
                  z.literal(10),
                  z.literal(11),
                  z.literal(12),
                  z.literal(13),
                  z.literal(14),
                  z.literal(100),
                ]),
              ),
            ),
          )
          .exactOptional(),
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/modes',
    describeRoute({
      deprecated: false,
      operationId: 'Disruptions_GetDisruptionModes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DisruptionModesResponseSchema) },
            'text/html': { schema: resolver(V3DisruptionModesResponseSchema) },
            'text/json': { schema: resolver(V3DisruptionModesResponseSchema) },
          },
          description: 'Disruption specific modes',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'Get all disruption modes',
      tags: ['Disruptions'],
    }),
    validator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/route/:route_id',
    describeRoute({
      deprecated: false,
      operationId: 'Disruptions_GetDisruptionsByRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/html': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/json': { schema: resolver(V3DisruptionsResponseSchema) },
          },
          description: 'All disruption information (if any exists) for the specified route.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular route',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/route/:route_id/stop/:stop_id',
    describeRoute({
      deprecated: false,
      operationId: 'Disruptions_GetDisruptionsByRouteAndStop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/html': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/json': { schema: resolver(V3DisruptionsResponseSchema) },
          },
          description:
            'All disruption information (if any exists) for the specified route and stop.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular route and stop',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/stop/:stop_id',
    describeRoute({
      deprecated: false,
      operationId: 'Disruptions_GetDisruptionsByStop',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/html': { schema: resolver(V3DisruptionsResponseSchema) },
            'text/json': { schema: resolver(V3DisruptionsResponseSchema) },
          },
          description: 'All disruption information (if any exists) for the specified stop.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular stop',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      z.object({
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        disruption_status: z.enum(['current', 'planned']).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/disruptions/:disruption_id',
    describeRoute({
      deprecated: false,
      operationId: 'Disruptions_GetDisruptionById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3DisruptionResponseSchema) },
            'text/html': { schema: resolver(V3DisruptionResponseSchema) },
            'text/json': { schema: resolver(V3DisruptionResponseSchema) },
          },
          description: 'Disruption information for the specified disruption ID.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View a specific disruption',
      tags: ['Disruptions'],
    }),
    validator('param', z.object({ disruption_id: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/fare_estimate/min_zone/:minZone/max_zone/:maxZone',
    describeRoute({
      deprecated: false,
      operationId: 'FareEstimate_GetFareEstimateByZone',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3FareEstimateResponseSchema) },
            'text/html': { schema: resolver(V3FareEstimateResponseSchema) },
            'text/json': { schema: resolver(V3FareEstimateResponseSchema) },
          },
          description: 'Resultant set fare estimates',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'Estimate a fare by zone',
      tags: ['FareEstimate'],
    }),
    validator(
      'param',
      z.object({
        minZone: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        maxZone: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        journey_touch_on_utc: z.iso.datetime({ offset: true }).exactOptional(),
        journey_touch_off_utc: z.iso.datetime({ offset: true }).exactOptional(),
        is_journey_in_free_tram_zone: z.stringbool().exactOptional(),
        travelled_route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/outlets',
    describeRoute({
      deprecated: false,
      operationId: 'Outlets_GetAllOutlets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3OutletResponseSchema) },
            'text/html': { schema: resolver(V3OutletResponseSchema) },
            'text/json': { schema: resolver(V3OutletResponseSchema) },
          },
          description: 'Ticket outlets.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'List all ticket outlets',
      tags: ['Outlets'],
    }),
    validator(
      'query',
      z.object({
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/outlets/location/:latitude,:longitude',
    describeRoute({
      deprecated: false,
      operationId: 'Outlets_GetOutletsByGeolocation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3OutletGeolocationResponseSchema) },
            'text/html': { schema: resolver(V3OutletGeolocationResponseSchema) },
            'text/json': { schema: resolver(V3OutletGeolocationResponseSchema) },
          },
          description: 'Ticket outlets near the specified location.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'List ticket outlets near a specific location',
      tags: ['Outlets'],
    }),
    validator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/pattern/run/:run_ref/route_type/:route_type',
    describeRoute({
      deprecated: false,
      operationId: 'Patterns_GetPatternByRun',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3StoppingPatternSchema) },
            'text/html': { schema: resolver(V3StoppingPatternSchema) },
            'text/json': { schema: resolver(V3StoppingPatternSchema) },
          },
          description:
            'The stopping pattern of the specified run_ref and route type. (NOTE: the departure sequence field should be used to sort departures in chronological order, however it is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4)',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View the stopping pattern for a specific trip/service run',
      tags: ['Patterns'],
    }),
    validator(
      'param',
      z.object({
        run_ref: z.string(),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'All',
              'Stop',
              'Route',
              'Run',
              'Direction',
              'Disruption',
              'VehicleDescriptor',
              'VehiclePosition',
              'None',
            ]),
          ),
        ),
        stop_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_skipped_stops: z.stringbool().exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/route_types',
    describeRoute({
      deprecated: false,
      operationId: 'RouteTypes_GetRouteTypes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3RouteTypesResponseSchema) },
            'text/html': { schema: resolver(V3RouteTypesResponseSchema) },
            'text/json': { schema: resolver(V3RouteTypesResponseSchema) },
          },
          description: 'All route types (i.e. identifiers of transport modes) and their names.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all route types and their names',
      tags: ['RouteTypes'],
    }),
    validator(
      'query',
      z.object({
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/routes',
    describeRoute({
      deprecated: false,
      operationId: 'Routes_OneOrMoreRoutes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3RouteResponseSchema) },
            'text/html': { schema: resolver(V3RouteResponseSchema) },
            'text/json': { schema: resolver(V3RouteResponseSchema) },
          },
          description: 'Route names and numbers for all routes of all route types.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View route names and numbers for all routes',
      tags: ['Routes'],
    }),
    validator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        route_name: z.string().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/routes/:route_id',
    describeRoute({
      deprecated: false,
      operationId: 'Routes_RouteFromId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3RouteResponseSchema) },
            'text/html': { schema: resolver(V3RouteResponseSchema) },
            'text/json': { schema: resolver(V3RouteResponseSchema) },
          },
          description: 'The route name and number for the specified route ID.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View route name and number for specific route ID',
      tags: ['Routes'],
    }),
    validator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        include_geopath: z.stringbool().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/route/:route_id',
    describeRoute({
      deprecated: false,
      operationId: 'Runs_ForRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3RunsResponseSchema) },
            'text/html': { schema: resolver(V3RunsResponseSchema) },
            'text/json': { schema: resolver(V3RunsResponseSchema) },
          },
          description: 'All trip/service run details for the specified route ID.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific route ID',
      tags: ['Runs'],
    }),
    validator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
          )
          .exactOptional(),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/route/:route_id/route_type/:route_type',
    describeRoute({
      deprecated: false,
      operationId: 'Runs_ForRouteAndRouteType',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3RunsResponseSchema) },
            'text/html': { schema: resolver(V3RunsResponseSchema) },
            'text/json': { schema: resolver(V3RunsResponseSchema) },
          },
          description: 'All trip/service run details for the specified route ID and route type.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific route ID and route type',
      tags: ['Runs'],
    }),
    validator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/:run_ref',
    describeRoute({
      deprecated: false,
      operationId: 'Runs_ForRun',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3RunsResponseSchema) },
            'text/html': { schema: resolver(V3RunsResponseSchema) },
            'text/json': { schema: resolver(V3RunsResponseSchema) },
          },
          description: 'All trip/service run details for the specified run_ref.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific run_ref',
      tags: ['Runs'],
    }),
    validator('param', z.object({ run_ref: z.string() })),
    validator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/runs/:run_ref/route_type/:route_type',
    describeRoute({
      deprecated: false,
      operationId: 'Runs_ForRunAndRouteType',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3RunResponseSchema) },
            'text/html': { schema: resolver(V3RunResponseSchema) },
            'text/json': { schema: resolver(V3RunResponseSchema) },
          },
          description: 'The trip/service run details for the run_ref and route type specified.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View the trip/service run for a specific run_ref and route type',
      tags: ['Runs'],
    }),
    validator(
      'param',
      z.object({
        run_ref: z.string(),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        expand: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: z.iso.datetime({ offset: true }).exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/search/:search_term',
    describeRoute({
      deprecated: false,
      operationId: 'Search_Search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3SearchResultSchema) },
            'text/html': { schema: resolver(V3SearchResultSchema) },
            'text/json': { schema: resolver(V3SearchResultSchema) },
          },
          description:
            'Stops, routes and myki ticket outlets that contain the search term (note: stops and routes are ordered by route_type by default).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View stops, routes and myki ticket outlets that match the search term',
      tags: ['Search'],
    }),
    validator('param', z.object({ search_term: z.string() })),
    validator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        latitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        longitude: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .exactOptional(),
        include_addresses: z.stringbool().exactOptional(),
        include_outlets: z.stringbool().exactOptional(),
        match_stop_by_suburb: z.stringbool().exactOptional(),
        match_route_by_suburb: z.stringbool().exactOptional(),
        match_stop_by_gtfs_stop_id: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stops/location/:latitude,:longitude',
    describeRoute({
      deprecated: false,
      operationId: 'Stops_StopsByGeolocation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3StopsByDistanceResponseSchema) },
            'text/html': { schema: resolver(V3StopsByDistanceResponseSchema) },
            'text/json': { schema: resolver(V3StopsByDistanceResponseSchema) },
          },
          description: 'All stops near the specified location.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all stops near a specific location',
      tags: ['Stops'],
    }),
    validator(
      'param',
      z.object({
        latitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        longitude: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        route_types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          )
          .exactOptional(),
        max_results: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        max_distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stops/route/:route_id/route_type/:route_type',
    describeRoute({
      deprecated: false,
      operationId: 'Stops_StopsForRoute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3StopsOnRouteResponseSchema) },
            'text/html': { schema: resolver(V3StopsOnRouteResponseSchema) },
            'text/json': { schema: resolver(V3StopsOnRouteResponseSchema) },
          },
          description: 'All stops on the specified route.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all stops on a specific route',
      tags: ['Stops'],
    }),
    validator(
      'param',
      z.object({
        route_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        direction_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        include_geopath: z.stringbool().exactOptional(),
        geopath_utc: z.iso.datetime({ offset: true }).exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/stops/:stop_id/route_type/:route_type',
    describeRoute({
      deprecated: false,
      operationId: 'Stops_StopDetails',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(V3StopResponseSchema) },
            'text/html': { schema: resolver(V3StopResponseSchema) },
            'text/json': { schema: resolver(V3StopResponseSchema) },
          },
          description:
            'Stop location, amenity and accessibility facility information for the specified stop (metropolitan and V/Line stations only).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(V3ErrorResponseSchema) },
            'text/html': { schema: resolver(V3ErrorResponseSchema) },
            'text/json': { schema: resolver(V3ErrorResponseSchema) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View facilities at a specific stop (Metro and V/Line stations only)',
      tags: ['Stops'],
    }),
    validator(
      'param',
      z.object({
        stop_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        route_type: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        stop_location: z.stringbool().exactOptional(),
        stop_amenities: z.stringbool().exactOptional(),
        stop_accessibility: z.stringbool().exactOptional(),
        stop_contact: z.stringbool().exactOptional(),
        stop_ticket: z.stringbool().exactOptional(),
        gtfs: z.stringbool().exactOptional(),
        stop_staffing: z.stringbool().exactOptional(),
        stop_disruptions: z.stringbool().exactOptional(),
        token: z.string().exactOptional(),
        devid: z.string().exactOptional(),
        signature: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

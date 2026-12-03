import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          platform_numbers: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          direction_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          gtfs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          date_utc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          include_cancelled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          look_backwards: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          include_geopath: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_id: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          gtfs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          date_utc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          include_cancelled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          look_backwards: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          include_geopath: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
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
      v.object({
        direction_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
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
      v.object({
        direction_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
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
      v.partial(
        v.object({
          route_types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
          disruption_modes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                  v.literal(100),
                ]),
              ),
            ),
          ),
          disruption_status: v.picklist(['current', 'planned']),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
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
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          disruption_status: v.picklist(['current', 'planned']),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          disruption_status: v.picklist(['current', 'planned']),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          disruption_status: v.picklist(['current', 'planned']),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
    validator(
      'param',
      v.object({
        disruption_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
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
      v.object({
        minZone: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        maxZone: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          journey_touch_on_utc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          journey_touch_off_utc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          is_journey_in_free_tram_zone: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          travelled_route_types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          max_distance: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        run_ref: v.string(),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
        stop_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_skipped_stops: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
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
      v.partial(v.object({ token: v.string(), devid: v.string(), signature: v.string() })),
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
      v.partial(
        v.object({
          route_types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
          route_name: v.string(),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          include_geopath: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          geopath_utc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          expand: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
          ),
          date_utc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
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
    validator('param', v.object({ run_ref: v.string() })),
    validator(
      'query',
      v.object({
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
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
      v.object({
        run_ref: v.string(),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        expand: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['All', 'VehicleDescriptor', 'VehiclePosition', 'None'])),
        ),
        date_utc: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        include_geopath: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.optional(v.string()),
        devid: v.optional(v.string()),
        signature: v.optional(v.string()),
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
    validator('param', v.object({ search_term: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          route_types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
          latitude: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          longitude: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          max_distance: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          include_addresses: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_outlets: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          match_stop_by_suburb: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          match_route_by_suburb: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          match_stop_by_gtfs_stop_id: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        latitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        longitude: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          route_types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
              ),
            ),
          ),
          max_results: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          max_distance: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          stop_disruptions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        route_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          stop_disruptions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_geopath: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          geopath_utc: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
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
      v.object({
        stop_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        route_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          stop_location: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          stop_amenities: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          stop_accessibility: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          stop_contact: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          stop_ticket: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          gtfs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          stop_staffing: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          stop_disruptions: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          token: v.string(),
          devid: v.string(),
          signature: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

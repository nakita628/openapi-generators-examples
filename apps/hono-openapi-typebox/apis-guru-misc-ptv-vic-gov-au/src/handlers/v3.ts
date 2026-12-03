import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v3Handler = new Hono()
  .get(
    '/v3/departures/route_type/:route_type/stop/:stop_id',
    describeRoute({
      deprecated: false,
      operationId: 'Departures_GetForStop',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DeparturesResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DeparturesResponseSchema)) },
          },
          description:
            'Service departures from the specified stop for all routes of the specified route type; departures are timetabled and real-time (if applicable).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View departures for all routes from a stop',
      tags: ['Departures'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
          stop_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          platform_numbers: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          direction_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          gtfs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          date_utc: Type.Optional(Type.String({ format: 'date-time' })),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_cancelled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          look_backwards: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('All'),
                Type.Literal('Stop'),
                Type.Literal('Route'),
                Type.Literal('Run'),
                Type.Literal('Direction'),
                Type.Literal('Disruption'),
                Type.Literal('VehicleDescriptor'),
                Type.Literal('VehiclePosition'),
                Type.Literal('None'),
              ]),
            ),
          ),
          include_geopath: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DeparturesResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DeparturesResponseSchema)) },
          },
          description:
            'Service departures from the specified stop for the specified route (and route type); departures are timetabled and real-time (if applicable).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View departures for a specific route from a stop',
      tags: ['Departures'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
          stop_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          route_id: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          gtfs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          date_utc: Type.Optional(Type.String({ format: 'date-time' })),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_cancelled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          look_backwards: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          expand: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('All'),
                Type.Literal('Stop'),
                Type.Literal('Route'),
                Type.Literal('Run'),
                Type.Literal('Direction'),
                Type.Literal('Disruption'),
                Type.Literal('VehicleDescriptor'),
                Type.Literal('VehiclePosition'),
                Type.Literal('None'),
              ]),
            ),
          ),
          include_geopath: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)) },
          },
          description: 'The directions that a specified route travels in.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View directions that a route travels in',
      tags: ['Directions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)) },
          },
          description: 'All routes that travel in the specified direction.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all routes for a direction of travel',
      tags: ['Directions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          direction_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DirectionsResponseSchema)) },
          },
          description:
            'All routes of the specified route type that travel in the specified direction.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all routes of a particular type for a direction of travel',
      tags: ['Directions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          direction_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
          },
          description: 'All disruption information for all route types.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for all route types',
      tags: ['Disruptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          route_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ]),
            ),
          ),
          disruption_modes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
                Type.Literal(5),
                Type.Literal(7),
                Type.Literal(8),
                Type.Literal(9),
                Type.Literal(10),
                Type.Literal(11),
                Type.Literal(12),
                Type.Literal(13),
                Type.Literal(14),
                Type.Literal(100),
              ]),
            ),
          ),
          disruption_status: Type.Optional(
            Type.Union([Type.Literal('current'), Type.Literal('planned')]),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DisruptionModesResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DisruptionModesResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DisruptionModesResponseSchema)) },
          },
          description: 'Disruption specific modes',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'Get all disruption modes',
      tags: ['Disruptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
          },
          description: 'All disruption information (if any exists) for the specified route.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular route',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disruption_status: Type.Optional(
            Type.Union([Type.Literal('current'), Type.Literal('planned')]),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
          },
          description:
            'All disruption information (if any exists) for the specified route and stop.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular route and stop',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          stop_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disruption_status: Type.Optional(
            Type.Union([Type.Literal('current'), Type.Literal('planned')]),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DisruptionsResponseSchema)) },
          },
          description: 'All disruption information (if any exists) for the specified stop.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular stop',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stop_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          disruption_status: Type.Optional(
            Type.Union([Type.Literal('current'), Type.Literal('planned')]),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3DisruptionResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3DisruptionResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3DisruptionResponseSchema)) },
          },
          description: 'Disruption information for the specified disruption ID.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View a specific disruption',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          disruption_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3FareEstimateResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3FareEstimateResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3FareEstimateResponseSchema)) },
          },
          description: 'Resultant set fare estimates',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'Estimate a fare by zone',
      tags: ['FareEstimate'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          minZone: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          maxZone: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          journey_touch_on_utc: Type.Optional(Type.String({ format: 'date-time' })),
          journey_touch_off_utc: Type.Optional(Type.String({ format: 'date-time' })),
          is_journey_in_free_tram_zone: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          travelled_route_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ]),
            ),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3OutletResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3OutletResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3OutletResponseSchema)) },
          },
          description: 'Ticket outlets.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'List all ticket outlets',
      tags: ['Outlets'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3OutletGeolocationResponseSchema)),
            },
            'text/html': {
              schema: resolver(toStandardSchemaV1(V3OutletGeolocationResponseSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(V3OutletGeolocationResponseSchema)),
            },
          },
          description: 'Ticket outlets near the specified location.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'List ticket outlets near a specific location',
      tags: ['Outlets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_distance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3StoppingPatternSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3StoppingPatternSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3StoppingPatternSchema)) },
          },
          description:
            'The stopping pattern of the specified run_ref and route type. (NOTE: the departure sequence field should be used to sort departures in chronological order, however it is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4)',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View the stopping pattern for a specific trip/service run',
      tags: ['Patterns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          run_ref: Type.String(),
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Array(
            Type.Union([
              Type.Literal('All'),
              Type.Literal('Stop'),
              Type.Literal('Route'),
              Type.Literal('Run'),
              Type.Literal('Direction'),
              Type.Literal('Disruption'),
              Type.Literal('VehicleDescriptor'),
              Type.Literal('VehiclePosition'),
              Type.Literal('None'),
            ]),
          ),
          stop_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          date_utc: Type.Optional(Type.String({ format: 'date-time' })),
          include_skipped_stops: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_geopath: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3RouteTypesResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3RouteTypesResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3RouteTypesResponseSchema)) },
          },
          description: 'All route types (i.e. identifiers of transport modes) and their names.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all route types and their names',
      tags: ['RouteTypes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3RouteResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3RouteResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3RouteResponseSchema)) },
          },
          description: 'Route names and numbers for all routes of all route types.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View route names and numbers for all routes',
      tags: ['Routes'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          route_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ]),
            ),
          ),
          route_name: Type.Optional(Type.String()),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3RouteResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3RouteResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3RouteResponseSchema)) },
          },
          description: 'The route name and number for the specified route ID.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View route name and number for specific route ID',
      tags: ['Routes'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_geopath: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          geopath_utc: Type.Optional(Type.String({ format: 'date-time' })),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
          },
          description: 'All trip/service run details for the specified route ID.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific route ID',
      tags: ['Runs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('All'),
                Type.Literal('VehicleDescriptor'),
                Type.Literal('VehiclePosition'),
                Type.Literal('None'),
              ]),
            ),
          ),
          date_utc: Type.Optional(Type.String({ format: 'date-time' })),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
          },
          description: 'All trip/service run details for the specified route ID and route type.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific route ID and route type',
      tags: ['Runs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Array(
            Type.Union([
              Type.Literal('All'),
              Type.Literal('VehicleDescriptor'),
              Type.Literal('VehiclePosition'),
              Type.Literal('None'),
            ]),
          ),
          date_utc: Type.Optional(Type.String({ format: 'date-time' })),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3RunsResponseSchema)) },
          },
          description: 'All trip/service run details for the specified run_ref.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific run_ref',
      tags: ['Runs'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ run_ref: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Array(
            Type.Union([
              Type.Literal('All'),
              Type.Literal('VehicleDescriptor'),
              Type.Literal('VehiclePosition'),
              Type.Literal('None'),
            ]),
          ),
          date_utc: Type.Optional(Type.String({ format: 'date-time' })),
          include_geopath: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3RunResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3RunResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3RunResponseSchema)) },
          },
          description: 'The trip/service run details for the run_ref and route type specified.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View the trip/service run for a specific run_ref and route type',
      tags: ['Runs'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          run_ref: Type.String(),
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expand: Type.Array(
            Type.Union([
              Type.Literal('All'),
              Type.Literal('VehicleDescriptor'),
              Type.Literal('VehiclePosition'),
              Type.Literal('None'),
            ]),
          ),
          date_utc: Type.Optional(Type.String({ format: 'date-time' })),
          include_geopath: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3SearchResultSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3SearchResultSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3SearchResultSchema)) },
          },
          description:
            'Stops, routes and myki ticket outlets that contain the search term (note: stops and routes are ordered by route_type by default).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View stops, routes and myki ticket outlets that match the search term',
      tags: ['Search'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ search_term: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          route_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ]),
            ),
          ),
          latitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          longitude: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_distance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_addresses: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_outlets: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          match_stop_by_suburb: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          match_route_by_suburb: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          match_stop_by_gtfs_stop_id: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3StopsByDistanceResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3StopsByDistanceResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3StopsByDistanceResponseSchema)) },
          },
          description: 'All stops near the specified location.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all stops near a specific location',
      tags: ['Stops'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          latitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          longitude: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          route_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal(0),
                Type.Literal(1),
                Type.Literal(2),
                Type.Literal(3),
                Type.Literal(4),
              ]),
            ),
          ),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          max_distance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          stop_disruptions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(V3StopsOnRouteResponseSchema)),
            },
            'text/html': { schema: resolver(toStandardSchemaV1(V3StopsOnRouteResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3StopsOnRouteResponseSchema)) },
          },
          description: 'All stops on the specified route.',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all stops on a specific route',
      tags: ['Stops'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          route_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          stop_disruptions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_geopath: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          geopath_utc: Type.Optional(Type.String({ format: 'date-time' })),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(V3StopResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3StopResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3StopResponseSchema)) },
          },
          description:
            'Stop location, amenity and accessibility facility information for the specified stop (metropolitan and V/Line stations only).',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/html': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View facilities at a specific stop (Metro and V/Line stations only)',
      tags: ['Stops'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          stop_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          route_type: Type.Union([
            Type.Literal(0),
            Type.Literal(1),
            Type.Literal(2),
            Type.Literal(3),
            Type.Literal(4),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          stop_location: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stop_amenities: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stop_accessibility: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stop_contact: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stop_ticket: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          gtfs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stop_staffing: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          stop_disruptions: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          token: Type.Optional(Type.String()),
          devid: Type.Optional(Type.String()),
          signature: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

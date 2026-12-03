import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
          },
          description:
            'Service departures from the specified stop for all routes of the specified route type; departures are timetabled and real-time (if applicable).',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View departures for all routes from a stop',
      tags: ['Departures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
          stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform_numbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32()),
                ),
              ),
            ),
          ),
          direction_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          gtfs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          include_cancelled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          look_backwards: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          include_geopath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DeparturesResponseSchema)),
            },
          },
          description:
            'Service departures from the specified stop for the specified route (and route type); departures are timetabled and real-time (if applicable).',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View departures for a specific route from a stop',
      tags: ['Departures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
          stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          route_id: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          gtfs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          include_cancelled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          look_backwards: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          include_geopath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
          },
          description: 'The directions that a specified route travels in.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View directions that a route travels in',
      tags: ['Directions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
          },
          description: 'All routes that travel in the specified direction.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all routes for a direction of travel',
      tags: ['Directions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DirectionsResponseSchema)),
            },
          },
          description:
            'All routes of the specified route type that travel in the specified direction.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all routes of a particular type for a direction of travel',
      tags: ['Directions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
          },
          description: 'All disruption information for all route types.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for all route types',
      tags: ['Disruptions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
                ),
              ),
            ),
          ),
          disruption_modes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Literals([1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 100]),
                      ),
                    ),
                ),
              ),
            ),
          ),
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionModesResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionModesResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionModesResponseSchema)),
            },
          },
          description: 'Disruption specific modes',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'Get all disruption modes',
      tags: ['Disruptions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
          },
          description: 'All disruption information (if any exists) for the specified route.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular route',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
          },
          description:
            'All disruption information (if any exists) for the specified route and stop.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular route and stop',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionsResponseSchema)),
            },
          },
          description: 'All disruption information (if any exists) for the specified stop.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all disruptions for a particular stop',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disruption_status: Schema.optionalKey(Schema.Literals(['current', 'planned'])),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3DisruptionResponseSchema)),
            },
          },
          description: 'Disruption information for the specified disruption ID.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View a specific disruption',
      tags: ['Disruptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          disruption_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3FareEstimateResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3FareEstimateResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3FareEstimateResponseSchema)),
            },
          },
          description: 'Resultant set fare estimates',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'Estimate a fare by zone',
      tags: ['FareEstimate'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          minZone: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          maxZone: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          journey_touch_on_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          journey_touch_off_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          is_journey_in_free_tram_zone: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          travelled_route_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
                ),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3OutletResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3OutletResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3OutletResponseSchema)) },
          },
          description: 'Ticket outlets.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'List all ticket outlets',
      tags: ['Outlets'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3OutletGeolocationResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3OutletGeolocationResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3OutletGeolocationResponseSchema)),
            },
          },
          description: 'Ticket outlets near the specified location.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'List ticket outlets near a specific location',
      tags: ['Outlets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          longitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_distance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3StoppingPatternSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3StoppingPatternSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3StoppingPatternSchema)) },
          },
          description:
            'The stopping pattern of the specified run_ref and route type. (NOTE: the departure sequence field should be used to sort departures in chronological order, however it is not always N+1 or N-1 of the previous or following departure. e.g 100, 200, 250, 300 instead of 1, 2, 3, 4)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View the stopping pattern for a specific trip/service run',
      tags: ['Patterns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_ref: Schema.String,
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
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
          ),
          stop_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_skipped_stops: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_geopath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3RouteTypesResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3RouteTypesResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3RouteTypesResponseSchema)),
            },
          },
          description: 'All route types (i.e. identifiers of transport modes) and their names.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all route types and their names',
      tags: ['RouteTypes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3RouteResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3RouteResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3RouteResponseSchema)) },
          },
          description: 'Route names and numbers for all routes of all route types.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View route names and numbers for all routes',
      tags: ['Routes'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
                ),
              ),
            ),
          ),
          route_name: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3RouteResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3RouteResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3RouteResponseSchema)) },
          },
          description: 'The route name and number for the specified route ID.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View route name and number for specific route ID',
      tags: ['Routes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_geopath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          geopath_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)) },
          },
          description: 'All trip/service run details for the specified route ID.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific route ID',
      tags: ['Runs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']),
                ),
              ),
            ),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)) },
          },
          description: 'All trip/service run details for the specified route ID and route type.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific route ID and route type',
      tags: ['Runs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']),
              ),
            ),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3RunsResponseSchema)) },
          },
          description: 'All trip/service run details for the specified run_ref.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all trip/service runs for a specific run_ref',
      tags: ['Runs'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_ref: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']),
              ),
            ),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_geopath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3RunResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3RunResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3RunResponseSchema)) },
          },
          description: 'The trip/service run details for the run_ref and route type specified.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View the trip/service run for a specific run_ref and route type',
      tags: ['Runs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run_ref: Schema.String,
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expand: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals(['All', 'VehicleDescriptor', 'VehiclePosition', 'None']),
              ),
            ),
          ),
          date_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          include_geopath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3SearchResultSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3SearchResultSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3SearchResultSchema)) },
          },
          description:
            'Stops, routes and myki ticket outlets that contain the search term (note: stops and routes are ordered by route_type by default).',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View stops, routes and myki ticket outlets that match the search term',
      tags: ['Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ search_term: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
                ),
              ),
            ),
          ),
          latitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          max_distance: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
          ),
          include_addresses: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_outlets: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          match_stop_by_suburb: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          match_route_by_suburb: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          match_stop_by_gtfs_stop_id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3StopsByDistanceResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3StopsByDistanceResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3StopsByDistanceResponseSchema)),
            },
          },
          description: 'All stops near the specified location.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all stops near a specific location',
      tags: ['Stops'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          longitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
                ),
              ),
            ),
          ),
          max_results: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          max_distance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          stop_disruptions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
              schema: resolver(Schema.toStandardSchemaV1(V3StopsOnRouteResponseSchema)),
            },
            'text/html': {
              schema: resolver(Schema.toStandardSchemaV1(V3StopsOnRouteResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3StopsOnRouteResponseSchema)),
            },
          },
          description: 'All stops on the specified route.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View all stops on a specific route',
      tags: ['Stops'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          route_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          stop_disruptions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_geopath: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          geopath_utc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3StopResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3StopResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3StopResponseSchema)) },
          },
          description:
            'Stop location, amenity and accessibility facility information for the specified stop (metropolitan and V/Line stations only).',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Invalid Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)),
            },
            'text/html': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(V3ErrorResponseSchema)) },
          },
          description: 'Access Denied',
        },
      },
      summary: 'View facilities at a specific stop (Metro and V/Line stations only)',
      tags: ['Stops'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stop_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          route_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4]))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stop_location: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stop_amenities: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stop_accessibility: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stop_contact: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stop_ticket: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          gtfs: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stop_staffing: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stop_disruptions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          token: Schema.optionalKey(Schema.String),
          devid: Schema.optionalKey(Schema.String),
          signature: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

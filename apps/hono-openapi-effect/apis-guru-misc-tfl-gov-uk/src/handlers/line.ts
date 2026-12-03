import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TflApiPresentationEntitiesDisruptionSchema,
  TflApiPresentationEntitiesLineSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesRouteSearchResponseSchema,
  TflApiPresentationEntitiesRouteSequenceSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesTimetableResponseSchema,
} from '../components'

export const lineHandler = new Hono()
  .get(
    '/Line/Meta/DisruptionCategories',
    describeRoute({
      deprecated: false,
      operationId: 'Line_MetaDisruptionCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of valid disruption categories',
      tags: ['Line'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Meta/Modes',
    describeRoute({
      deprecated: false,
      operationId: 'Line_MetaModes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of valid modes',
      tags: ['Line'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Meta/ServiceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'Line_MetaServiceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'application/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of valid ServiceTypes to filter on',
      tags: ['Line'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Meta/Severity',
    describeRoute({
      deprecated: false,
      operationId: 'Line_MetaSeverity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStatusSeveritySchema),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStatusSeveritySchema),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStatusSeveritySchema),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(TflApiPresentationEntitiesStatusSeveritySchema),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of valid severity codes',
      tags: ['Line'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Mode/:modes',
    describeRoute({
      deprecated: false,
      operationId: 'Line_GetByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that serve the given modes.',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Mode/:modes/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'Line_DisruptionByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for all lines of the given modes.',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Mode/:modes/Route',
    describeRoute({
      deprecated: false,
      operationId: 'Line_RouteByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all lines and their valid routes for given modes, including the name and id of the originating and terminating stops for each route',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Mode/:modes/Status',
    describeRoute({
      deprecated: false,
      operationId: 'Line_StatusByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for all lines for the given modes',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(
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
          severityLevel: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Route',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Route',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Get all valid routes for all lines, including the name and id of the originating and terminating stops for each route.',
      tags: ['Line'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Search/:query',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search for lines or routes matching the query string',
      tags: ['Line'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Status/:severity',
    describeRoute({
      deprecated: false,
      operationId: 'Line_StatusBySeverity',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the line status for all lines with a given severity\r\n            A list of valid severity codes can be obtained from a call to Line/Meta/Severity',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          severity: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that match the specified line ids.',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Arrivals/:stopPointId',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Arrivals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get the list of arrival predictions for given line ids based at the given stop',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          stopPointId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(Schema.Literals(['inbound', 'outbound', 'all'])),
          destinationStationId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Disruption',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for the given line ids',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Route',
    describeRoute({
      deprecated: false,
      operationId: 'Line_LineRoutesByIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Get all valid routes for given line ids, including the name and id of the originating and terminating stops for each route.',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Status',
    describeRoute({
      deprecated: false,
      operationId: 'Line_StatusByIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Status/:StartDate/to/:EndDate',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Status',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          StartDate: Schema.String,
          EndDate: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detail: Schema.optionalKey(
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
          startDate: Schema.String,
          endDate: Schema.String,
          'dateRange.startDate': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'dateRange.endDate': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Route/Sequence/:direction',
    describeRoute({
      deprecated: false,
      operationId: 'Line_RouteSequence',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all valid routes for given line id, including the sequence of stops on each route.',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          direction: Schema.Literals(['inbound', 'outbound', 'all']),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['Regular', 'Night']))),
            ),
          ),
          excludeCrowding: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/StopPoints',
    describeRoute({
      deprecated: false,
      operationId: 'Line_StopPoints',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of the stations that serve the given line id',
      tags: ['Line'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tflOperatedNationalRailStationsOnly: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Timetable',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the timetable for a specified station on the give line',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fromStopPointId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId/to/:toStopPointId',
    describeRoute({
      deprecated: false,
      operationId: 'Line_TimetableTo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the timetable for a specified station on the give line with specified destination',
      tags: ['Line'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromStopPointId: Schema.String,
          id: Schema.String,
          toStopPointId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

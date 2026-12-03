import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const lineHandler = new Hono()
  .get(
    '/Line/Meta/DisruptionCategories',
    describeRoute({
      deprecated: false,
      operationId: 'Line_MetaDisruptionCategories',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesModeSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesModeSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
            'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStatusSeveritySchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStatusSeveritySchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStatusSeveritySchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStatusSeveritySchema)),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that serve the given modes.',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modes: Type.Array(Type.String()) }))),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for all lines of the given modes.',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modes: Type.Array(Type.String()) }))),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ modes: Type.Array(Type.String()) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          serviceTypes: Type.Optional(
            Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for all lines for the given modes',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ modes: Type.Array(Type.String()) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detail: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          severityLevel: Type.Optional(Type.String()),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          serviceTypes: Type.Optional(
            Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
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
                toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesRouteSearchResponseSchema),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search for lines or routes matching the query string',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          modes: Type.Optional(Type.Array(Type.String())),
          serviceTypes: Type.Optional(
            Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          severity: Codec(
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that match the specified line ids.',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesPredictionSchema)),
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
      toStandardSchemaV1(
        Type.Object({ ids: Type.Array(Type.String()), stopPointId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: Type.Optional(
            Type.Union([Type.Literal('inbound'), Type.Literal('outbound'), Type.Literal('all')]),
          ),
          destinationStationId: Type.Optional(Type.String()),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesDisruptionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for the given line ids',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          serviceTypes: Type.Optional(
            Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detail: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesLineSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.String()),
          StartDate: Type.String(),
          EndDate: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detail: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          startDate: Type.String(),
          endDate: Type.String(),
          'dateRange.startDate': Type.Optional(Type.String({ format: 'date-time' })),
          'dateRange.endDate': Type.Optional(Type.String({ format: 'date-time' })),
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
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRouteSequenceSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          direction: Type.Union([
            Type.Literal('inbound'),
            Type.Literal('outbound'),
            Type.Literal('all'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          serviceTypes: Type.Optional(
            Type.Array(Type.Union([Type.Literal('Regular'), Type.Literal('Night')])),
          ),
          excludeCrowding: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesStopPointSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of the stations that serve the given line id',
      tags: ['Line'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tflOperatedNationalRailStationsOnly: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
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
      toStandardSchemaV1(Type.Object({ fromStopPointId: Type.String(), id: Type.String() })),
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
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(TflApiPresentationEntitiesTimetableResponseSchema),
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
      toStandardSchemaV1(
        Type.Object({
          fromStopPointId: Type.String(),
          id: Type.String(),
          toStopPointId: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

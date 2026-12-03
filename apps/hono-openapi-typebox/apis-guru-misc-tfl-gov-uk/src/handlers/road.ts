import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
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

export const roadHandler = new Hono()
  .get(
    '/Road',
    describeRoute({
      deprecated: false,
      operationId: 'Road_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets all roads managed by TfL',
      tags: ['Road'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/Meta/Categories',
    describeRoute({
      deprecated: false,
      operationId: 'Road_MetaCategories',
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
      summary: 'Gets a list of valid RoadDisruption categories',
      tags: ['Road'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/Meta/Severities',
    describeRoute({
      deprecated: false,
      operationId: 'Road_MetaSeverities',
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
      summary: 'Gets a list of valid RoadDisruption severity codes',
      tags: ['Road'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/all/Disruption/:disruptionIds',
    describeRoute({
      deprecated: false,
      operationId: 'Road_DisruptionById',
      responses: {
        '200': {
          content: {
            'application/geo+json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'text/xml': {
              schema: resolver(toStandardSchemaV1(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of active disruptions filtered by disruption Ids.',
      tags: ['Road'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ disruptionIds: Type.Array(Type.String()) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          stripContent: Type.Optional(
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
    '/Road/all/Street/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'Road_DisruptedStreets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
            'text/xml': { schema: resolver(toStandardSchemaV1(SystemObjectSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets a list of disrupted streets. If no date filters are provided, current disruptions are returned.',
      tags: ['Road'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.String({ format: 'date-time' }),
          endDate: Type.String({ format: 'date-time' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/:ids',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the road with the specified id (e.g. A1)',
      tags: ['Road'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Road/:ids/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'Road_Disruption',
      responses: {
        '200': {
          content: {
            'application/geo+json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadDisruptionSchema)),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadDisruptionSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadDisruptionSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadDisruptionSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadDisruptionSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get active disruptions, filtered by road ids',
      tags: ['Road'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          stripContent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          severities: Type.Optional(Type.Array(Type.String())),
          categories: Type.Optional(Type.Array(Type.String())),
          closures: Type.Optional(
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
    '/Road/:ids/Status',
    describeRoute({
      deprecated: false,
      operationId: 'Road_Status',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(Type.Array(TflApiPresentationEntitiesRoadCorridorSchema)),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the specified roads with the status aggregated over the date range specified, or now until the end of today if no dates are passed.',
      tags: ['Road'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ids: Type.Array(Type.String()) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'dateRangeNullable.startDate': Type.Optional(Type.String({ format: 'date-time' })),
          'dateRangeNullable.endDate': Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )

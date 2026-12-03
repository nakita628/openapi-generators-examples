import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesRoadCorridorSchema,
  TflApiPresentationEntitiesRoadDisruptionSchema,
  TflApiPresentationEntitiesStatusSeveritySchema,
} from '../components'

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
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)) },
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
              schema: resolver(z.array(TflApiPresentationEntitiesStatusSeveritySchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesStatusSeveritySchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesStatusSeveritySchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesStatusSeveritySchema)),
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
              schema: resolver(TflApiPresentationEntitiesRoadDisruptionSchema),
            },
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesRoadDisruptionSchema),
            },
            'application/xml': { schema: resolver(TflApiPresentationEntitiesRoadDisruptionSchema) },
            'text/json': { schema: resolver(TflApiPresentationEntitiesRoadDisruptionSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesRoadDisruptionSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of active disruptions filtered by disruption Ids.',
      tags: ['Road'],
    }),
    validator(
      'param',
      z.object({
        disruptionIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator('query', z.object({ stripContent: z.stringbool().exactOptional() })),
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
            'application/json': { schema: resolver(SystemObjectSchema) },
            'application/xml': { schema: resolver(SystemObjectSchema) },
            'text/json': { schema: resolver(SystemObjectSchema) },
            'text/xml': { schema: resolver(SystemObjectSchema) },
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
      z.object({
        startDate: z.iso.datetime({ offset: true }),
        endDate: z.iso.datetime({ offset: true }),
      }),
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
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the road with the specified id (e.g. A1)',
      tags: ['Road'],
    }),
    validator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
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
              schema: resolver(z.array(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'application/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadDisruptionSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get active disruptions, filtered by road ids',
      tags: ['Road'],
    }),
    validator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        stripContent: z.stringbool().exactOptional(),
        severities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        categories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        closures: z.stringbool().exactOptional(),
      }),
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
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)),
            },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesRoadCorridorSchema)) },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the specified roads with the status aggregated over the date range specified, or now until the end of today if no dates are passed.',
      tags: ['Road'],
    }),
    validator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        'dateRangeNullable.startDate': z.iso.datetime({ offset: true }).exactOptional(),
        'dateRangeNullable.endDate': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

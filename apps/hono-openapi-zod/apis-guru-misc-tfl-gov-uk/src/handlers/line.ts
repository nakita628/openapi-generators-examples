import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that serve the given modes.',
      tags: ['Line'],
    }),
    validator(
      'param',
      z.object({
        modes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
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
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for all lines of the given modes.',
      tags: ['Line'],
    }),
    validator(
      'param',
      z.object({
        modes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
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
      z.object({
        modes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for all lines for the given modes',
      tags: ['Line'],
    }),
    validator(
      'param',
      z.object({
        modes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        detail: z.stringbool().exactOptional(),
        severityLevel: z.string().exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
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
      z.object({
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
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
              schema: resolver(TflApiPresentationEntitiesRouteSearchResponseSchema),
            },
            'application/xml': {
              schema: resolver(TflApiPresentationEntitiesRouteSearchResponseSchema),
            },
            'text/json': { schema: resolver(TflApiPresentationEntitiesRouteSearchResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesRouteSearchResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Search for lines or routes matching the query string',
      tags: ['Line'],
    }),
    validator('param', z.object({ query: z.string() })),
    validator(
      'query',
      z.object({
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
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
      z.object({
        severity: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that match the specified line ids.',
      tags: ['Line'],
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
    '/Line/:ids/Arrivals/:stopPointId',
    describeRoute({
      deprecated: false,
      operationId: 'Line_Arrivals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)),
            },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPredictionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get the list of arrival predictions for given line ids based at the given stop',
      tags: ['Line'],
    }),
    validator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        stopPointId: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        direction: z.enum(['inbound', 'outbound', 'all']).exactOptional(),
        destinationStationId: z.string().exactOptional(),
      }),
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
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesDisruptionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for the given line ids',
      tags: ['Line'],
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
    '/Line/:ids/Route',
    describeRoute({
      deprecated: false,
      operationId: 'Line_LineRoutesByIds',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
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
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
      }),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
      tags: ['Line'],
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
    validator('query', z.object({ detail: z.stringbool().exactOptional() })),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
      tags: ['Line'],
    }),
    validator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        StartDate: z.string(),
        EndDate: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        detail: z.stringbool().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        'dateRange.startDate': z.iso.datetime({ offset: true }).exactOptional(),
        'dateRange.endDate': z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
            'application/json': { schema: resolver(TflApiPresentationEntitiesRouteSequenceSchema) },
            'application/xml': { schema: resolver(TflApiPresentationEntitiesRouteSequenceSchema) },
            'text/json': { schema: resolver(TflApiPresentationEntitiesRouteSequenceSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesRouteSequenceSchema) },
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
      z.object({ id: z.string(), direction: z.enum(['inbound', 'outbound', 'all']) }),
    ),
    validator(
      'query',
      z.object({
        serviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Regular', 'Night'])),
          )
          .exactOptional(),
        excludeCrowding: z.stringbool().exactOptional(),
      }),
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
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointSchema)),
            },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesStopPointSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesStopPointSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of the stations that serve the given line id',
      tags: ['Line'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({ tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional() }),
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
              schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema),
            },
            'application/xml': {
              schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema),
            },
            'text/json': { schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the timetable for a specified station on the give line',
      tags: ['Line'],
    }),
    validator('param', z.object({ fromStopPointId: z.string(), id: z.string() })),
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
              schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema),
            },
            'application/xml': {
              schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema),
            },
            'text/json': { schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesTimetableResponseSchema) },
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
      z.object({ fromStopPointId: z.string(), id: z.string(), toStopPointId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

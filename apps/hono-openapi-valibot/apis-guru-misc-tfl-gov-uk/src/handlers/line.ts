import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
            'text/xml': { schema: resolver(v.array(v.string())) },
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
            'text/xml': { schema: resolver(v.array(v.string())) },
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
              schema: resolver(v.array(TflApiPresentationEntitiesStatusSeveritySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStatusSeveritySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesStatusSeveritySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStatusSeveritySchema)),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that serve the given modes.',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for all lines of the given modes.',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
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
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          serviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for all lines for the given modes',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        modes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          severityLevel: v.string(),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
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
      v.partial(
        v.object({
          serviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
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
    validator('param', v.object({ query: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          modes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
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
      v.object({
        severity: v.pipe(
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that match the specified line ids.',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
              schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)),
            },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPredictionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get the list of arrival predictions for given line ids based at the given stop',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        stopPointId: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          direction: v.picklist(['inbound', 'outbound', 'all']),
          destinationStationId: v.string(),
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
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)),
            },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesDisruptionSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get disruptions for the given line ids',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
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
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          serviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesLineSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
      tags: ['Line'],
    }),
    validator(
      'param',
      v.object({
        ids: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        StartDate: v.string(),
        EndDate: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        startDate: v.string(),
        endDate: v.string(),
        'dateRange.startDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        'dateRange.endDate': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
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
      v.object({ id: v.string(), direction: v.picklist(['inbound', 'outbound', 'all']) }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          serviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['Regular', 'Night'])),
          ),
          excludeCrowding: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)),
            },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesStopPointSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of the stations that serve the given line id',
      tags: ['Line'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          tflOperatedNationalRailStationsOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
    validator('param', v.object({ fromStopPointId: v.string(), id: v.string() })),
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
      v.object({ fromStopPointId: v.string(), id: v.string(), toStopPointId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

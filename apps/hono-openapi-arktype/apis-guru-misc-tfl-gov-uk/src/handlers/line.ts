import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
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
              schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesModeSchema).array()) },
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
            'application/json': { schema: resolver(type('string[]')) },
            'application/xml': { schema: resolver(type('string[]')) },
            'text/json': { schema: resolver(type('string[]')) },
            'text/xml': { schema: resolver(type('string[]')) },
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
              schema: resolver(type(TflApiPresentationEntitiesStatusSeveritySchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStatusSeveritySchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesStatusSeveritySchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStatusSeveritySchema).array()),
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
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that serve the given modes.',
      tags: ['Line'],
    }),
    validator(
      'param',
      type({
        modes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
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
      type({
        modes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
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
      type({
        modes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'query',
      type({
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for all lines for the given modes',
      tags: ['Line'],
    }),
    validator(
      'param',
      type({
        modes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'query',
      type({
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'severityLevel?': 'string',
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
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
      type({
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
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
    validator('param', type({ query: 'string' })),
    validator(
      'query',
      type({
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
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
      type({
        severity: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets lines that match the specified line ids.',
      tags: ['Line'],
    }),
    validator(
      'param',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
              schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPredictionSchema).array()),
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
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        stopPointId: 'string',
      }),
    ),
    validator(
      'query',
      type({ 'direction?': "'inbound' | 'outbound' | 'all'", 'destinationStationId?': 'string' }),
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
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptionSchema).array()),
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
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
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
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'query',
      type({
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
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
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status of for given line ids e.g Minor Delays',
      tags: ['Line'],
    }),
    validator(
      'param',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator(
      'query',
      type({
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesLineSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the line status for given line ids during the provided dates e.g Minor Delays',
      tags: ['Line'],
    }),
    validator(
      'param',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        StartDate: 'string',
        EndDate: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'detail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        startDate: 'string',
        endDate: 'string',
        'dateRange.startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dateRange.endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    validator('param', type({ id: 'string', direction: "'inbound' | 'outbound' | 'all'" })),
    validator(
      'query',
      type({
        'serviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'Regular' | 'Night'").array(),
        ),
        'excludeCrowding?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of the stations that serve the given line id',
      tags: ['Line'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'tflOperatedNationalRailStationsOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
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
    validator('param', type({ fromStopPointId: 'string', id: 'string' })),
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
    validator('param', type({ fromStopPointId: 'string', id: 'string', toStopPointId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

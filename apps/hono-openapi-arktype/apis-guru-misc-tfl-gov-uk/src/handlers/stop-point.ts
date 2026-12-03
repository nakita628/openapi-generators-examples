import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SystemObjectSchema,
  TflApiPresentationEntitiesArrivalDepartureSchema,
  TflApiPresentationEntitiesDisruptedPointSchema,
  TflApiPresentationEntitiesLineServiceTypeSchema,
  TflApiPresentationEntitiesModeSchema,
  TflApiPresentationEntitiesPlaceSchema,
  TflApiPresentationEntitiesPredictionSchema,
  TflApiPresentationEntitiesSearchResponseSchema,
  TflApiPresentationEntitiesStopPointSchema,
  TflApiPresentationEntitiesStopPointCategorySchema,
  TflApiPresentationEntitiesStopPointRouteSectionSchema,
  TflApiPresentationEntitiesStopPointsResponseSchema,
} from '../components'

export const stopPointHandler = new Hono()
  .get(
    '/StopPoint',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByGeoPoint',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema),
            },
            'application/xml': {
              schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema),
            },
            'text/json': { schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of StopPoints within {radius} by the specified criteria',
      tags: ['StopPoint'],
    }),
    validator(
      'query',
      type({
        stopTypes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'useStopPointHierarchy?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'categories?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'returnLines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'location.lat': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'location.lon': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Meta/Categories',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_MetaCategories',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointCategorySchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointCategorySchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointCategorySchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointCategorySchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the list of available StopPoint additional information categories',
      tags: ['StopPoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Meta/Modes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_MetaModes',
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
      summary: 'Gets the list of available StopPoint modes',
      tags: ['StopPoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Meta/StopTypes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_MetaStopTypes',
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
      summary: 'Gets the list of available StopPoint types',
      tags: ['StopPoint'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Mode/:modes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema),
            },
            'application/xml': {
              schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema),
            },
            'text/json': { schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesStopPointsResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of StopPoints filtered by the modes available at that StopPoint.',
      tags: ['StopPoint'],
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
        'page?': type('string')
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
    '/StopPoint/Mode/:modes/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_DisruptionByMode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a distinct list of disrupted stop points for the given modes',
      tags: ['StopPoint'],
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
        'includeRouteBlockedStops?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Search',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesSearchResponseSchema),
            },
            'application/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/json': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
      tags: ['StopPoint'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'lines?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeHubs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tflOperatedNationalRailStationsOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Search/:query',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(TflApiPresentationEntitiesSearchResponseSchema),
            },
            'application/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/json': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
            'text/xml': { schema: resolver(TflApiPresentationEntitiesSearchResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Search StopPoints by their common name, or their 5-digit Countdown Bus Stop Code.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ query: 'string' })),
    validator(
      'query',
      type({
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'faresOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'lines?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeHubs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tflOperatedNationalRailStationsOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/ServiceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetServiceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineServiceTypeSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineServiceTypeSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesLineServiceTypeSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesLineServiceTypeSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Gets the service types for a given stoppoint',
      tags: ['StopPoint'],
    }),
    validator(
      'query',
      type({
        id: 'string',
        'lineIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'modes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Sms/:id',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetBySms',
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
      summary: 'Gets a StopPoint for a given sms code.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'output?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Type/:types',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByType',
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
      summary: 'Gets all stop points of a given type',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      type({
        types: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Type/:types/page/:page',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetByTypeWithPagination',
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
      summary: 'Gets all the stop points of given type(s) with a page number',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      type({
        types: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        page: type('string')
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
    '/StopPoint/:ids',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Get',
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
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
      tags: ['StopPoint'],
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
        'includeCrowdingData?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:ids/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Disruption',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesDisruptedPointSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets all disruptions for the specified StopPointId, plus disruptions for any child Naptan records it may have.',
      tags: ['StopPoint'],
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
        'getFamily?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeRouteBlockedStops?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'flattenResponse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/ArrivalDepartures',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_ArrivalDepartures',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesArrivalDepartureSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesArrivalDepartureSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesArrivalDepartureSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesArrivalDepartureSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        lineIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/Arrivals',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Arrivals',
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
      summary: 'Gets the list of arrival predictions for the given stop point id',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/CanReachOnLine/:lineId',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_ReachableFrom',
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
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string', lineId: 'string' })),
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
    '/StopPoint/:id/Crowding/:line',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Crowding',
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
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string', line: 'string' })),
    validator('query', type({ direction: "'inbound' | 'outbound' | 'all'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/DirectionTo/:toStopPointId',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Direction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type('string')) },
            'application/xml': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
            'text/xml': { schema: resolver(type('string')) },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string', toStopPointId: 'string' })),
    validator('query', type({ 'lineId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/Route',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Route',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array()),
            },
            'text/json': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array()),
            },
            'text/xml': {
              schema: resolver(type(TflApiPresentationEntitiesStopPointRouteSectionSchema).array()),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string' })),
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
    '/StopPoint/:id/placeTypes',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of places corresponding to a given id and place types.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        placeTypes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:stopPointId/CarParks',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetCarParksById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Get car parks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ stopPointId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:stopPointId/TaxiRanks',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetTaxiRanksByIds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'application/xml': {
              schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()),
            },
            'text/json': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
            'text/xml': { schema: resolver(type(TflApiPresentationEntitiesPlaceSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', type({ stopPointId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        stopTypes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        radius: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        useStopPointHierarchy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        returnLines: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'location.lat': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        'location.lon': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointCategorySchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointCategorySchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointCategorySchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointCategorySchema)),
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
            'application/json': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesModeSchema)) },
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
            'application/json': { schema: resolver(v.array(v.string())) },
            'application/xml': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
            'text/xml': { schema: resolver(v.array(v.string())) },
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
          page: v.pipe(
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
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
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
          includeRouteBlockedStops: v.pipe(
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
      v.object({
        query: v.string(),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        faresOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        lines: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        includeHubs: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tflOperatedNationalRailStationsOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
          faresOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          lines: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          includeHubs: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    '/StopPoint/ServiceTypes',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_GetServiceTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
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
      v.object({
        id: v.string(),
        lineIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        modes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ output: v.string() }))),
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
      summary: 'Gets all stop points of a given type',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      v.object({
        types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
      summary: 'Gets all the stop points of given type(s) with a page number',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      v.object({
        types: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        page: v.pipe(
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
    '/StopPoint/:ids',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Get',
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
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
      tags: ['StopPoint'],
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
          includeCrowdingData: v.pipe(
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
    '/StopPoint/:ids/Disruption',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Disruption',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesDisruptedPointSchema)),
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
          getFamily: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeRouteBlockedStops: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          flattenResponse: v.pipe(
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
    '/StopPoint/:id/ArrivalDepartures',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_ArrivalDepartures',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        lineIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
      summary: 'Gets the list of arrival predictions for the given stop point id',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ id: v.string() })),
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
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ id: v.string(), lineId: v.string() })),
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
    '/StopPoint/:id/Crowding/:line',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Crowding',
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
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ id: v.string(), line: v.string() })),
    validator('query', v.object({ direction: v.picklist(['inbound', 'outbound', 'all']) })),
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
            'application/json': { schema: resolver(v.string()) },
            'application/xml': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
            'text/xml': { schema: resolver(v.string()) },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ id: v.string(), toStopPointId: v.string() })),
    validator('query', v.partial(v.object({ lineId: v.string() }))),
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
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
            'application/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
            'text/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
            'text/xml': {
              schema: resolver(v.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ id: v.string() })),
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
    '/StopPoint/:id/placeTypes',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of places corresponding to a given id and place types.',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        placeTypes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get car parks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ stopPointId: v.string() })),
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
              schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(v.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', v.object({ stopPointId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        stopTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        useStopPointHierarchy: z.stringbool().exactOptional(),
        modes: z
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
        returnLines: z.stringbool().exactOptional(),
        'location.lat': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        'location.lon': z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointCategorySchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointCategorySchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointCategorySchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointCategorySchema)),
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
            'application/json': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesModeSchema)) },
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
            'application/json': { schema: resolver(z.array(z.string())) },
            'application/xml': { schema: resolver(z.array(z.string())) },
            'text/json': { schema: resolver(z.array(z.string())) },
            'text/xml': { schema: resolver(z.array(z.string())) },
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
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
      z.object({
        modes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator('query', z.object({ includeRouteBlockedStops: z.stringbool().exactOptional() })),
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
      z.object({
        query: z.string(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        faresOnly: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeHubs: z.stringbool().exactOptional(),
        tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional(),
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
        faresOnly: z.stringbool().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        lines: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeHubs: z.stringbool().exactOptional(),
        tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional(),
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
              schema: resolver(z.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesLineServiceTypeSchema)),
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
      z.object({
        id: z.string(),
        lineIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ output: z.string().exactOptional() })),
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
      summary: 'Gets all stop points of a given type',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      z.object({
        types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
      summary: 'Gets all the stop points of given type(s) with a page number',
      tags: ['StopPoint'],
    }),
    validator(
      'param',
      z.object({
        types: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      summary: 'Gets a list of StopPoints corresponding to the given list of stop ids.',
      tags: ['StopPoint'],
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
    validator('query', z.object({ includeCrowdingData: z.stringbool().exactOptional() })),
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
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesDisruptedPointSchema)),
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
        getFamily: z.stringbool().exactOptional(),
        includeRouteBlockedStops: z.stringbool().exactOptional(),
        flattenResponse: z.stringbool().exactOptional(),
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
              schema: resolver(z.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesArrivalDepartureSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary:
        'Gets the list of arrival and departure predictions for the given stop point id (overground, Elizabeth line and thameslink only)',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        lineIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
      summary: 'Gets the list of arrival predictions for the given stop point id',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ id: z.string() })),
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
      summary: 'Gets Stopoints that are reachable from a station/line combination.',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ id: z.string(), lineId: z.string() })),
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
    '/StopPoint/:id/Crowding/:line',
    describeRoute({
      deprecated: false,
      operationId: 'StopPoint_Crowding',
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
      summary:
        'Gets all the Crowding data (static) for the StopPointId, plus crowding data for a given line and optionally a particular direction.',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ id: z.string(), line: z.string() })),
    validator('query', z.object({ direction: z.enum(['inbound', 'outbound', 'all']) })),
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
            'application/json': { schema: resolver(z.string()) },
            'application/xml': { schema: resolver(z.string()) },
            'text/json': { schema: resolver(z.string()) },
            'text/xml': { schema: resolver(z.string()) },
          },
          description: 'OK',
        },
      },
      summary:
        'Returns the canonical direction, "inbound" or "outbound", for a given pair of stop point Ids in the direction from -&gt; to.',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ id: z.string(), toStopPointId: z.string() })),
    validator('query', z.object({ lineId: z.string().exactOptional() })),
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
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
            'application/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
            'text/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
            'text/xml': {
              schema: resolver(z.array(TflApiPresentationEntitiesStopPointRouteSectionSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Returns the route sections for all the lines that service the given stop point ids',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    '/StopPoint/:id/placeTypes',
    describeRoute({
      deprecated: false,
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get a list of places corresponding to a given id and place types.',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        placeTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
              schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get car parks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ stopPointId: z.string() })),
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
              schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)),
            },
            'application/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/json': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
            'text/xml': { schema: resolver(z.array(TflApiPresentationEntitiesPlaceSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Gets a list of taxi ranks corresponding to the given stop point id.',
      tags: ['StopPoint'],
    }),
    validator('param', z.object({ stopPointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stopPointHandler = new Hono()
  .get(
    '/StopPoint',
    sValidator(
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
  .get('/StopPoint/Meta/Categories', (c) => { throw new Error('Not implemented') })
  .get('/StopPoint/Meta/Modes', (c) => { throw new Error('Not implemented') })
  .get('/StopPoint/Meta/StopTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/StopPoint/Mode/:modes',
    sValidator(
      'param',
      z.object({
        modes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        modes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('query', z.object({ includeRouteBlockedStops: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Search',
    sValidator(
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
    sValidator('param', z.object({ query: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ output: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/Type/:types',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('query', z.object({ includeCrowdingData: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:ids/Disruption',
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
  .get('/StopPoint/:id/Arrivals', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/StopPoint/:id/CanReachOnLine/:lineId',
    sValidator('param', z.object({ id: z.string(), lineId: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string(), line: z.string() })),
    sValidator('query', z.object({ direction: z.enum(['inbound', 'outbound', 'all']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/DirectionTo/:toStopPointId',
    sValidator('param', z.object({ id: z.string(), toStopPointId: z.string() })),
    sValidator('query', z.object({ lineId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:id/Route',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ stopPointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/StopPoint/:stopPointId/TaxiRanks',
    sValidator('param', z.object({ stopPointId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

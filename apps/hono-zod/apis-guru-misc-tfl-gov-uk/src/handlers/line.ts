import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const lineHandler = new Hono()
  .get('/Line/Meta/DisruptionCategories', (c) => { throw new Error('Not implemented') })
  .get('/Line/Meta/Modes', (c) => { throw new Error('Not implemented') })
  .get('/Line/Meta/ServiceTypes', (c) => { throw new Error('Not implemented') })
  .get('/Line/Meta/Severity', (c) => { throw new Error('Not implemented') })
  .get(
    '/Line/Mode/:modes',
    sValidator(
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
    sValidator(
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
        detail: z.stringbool().exactOptional(),
        severityLevel: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/Route',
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
    '/Line/Search/:query',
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        stopPointId: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        ids: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    sValidator('query', z.object({ detail: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:ids/Status/:StartDate/to/:EndDate',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({ id: z.string(), direction: z.enum(['inbound', 'outbound', 'all']) }),
    ),
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ tflOperatedNationalRailStationsOnly: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId',
    sValidator('param', z.object({ fromStopPointId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Line/:id/Timetable/:fromStopPointId/to/:toStopPointId',
    sValidator(
      'param',
      z.object({ fromStopPointId: z.string(), id: z.string(), toStopPointId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

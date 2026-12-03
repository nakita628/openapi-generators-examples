import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DateSchema,
  MarineAreaCodeSchema,
  StateTerritoryCodeSchema,
  TimeSchema,
} from '../components'

export const stationsHandler = new Hono()
  .get(
    '/stations/:stationId/observations',
    sValidator('param', z.object({ stationId: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/observations/latest',
    sValidator('param', z.object({ stationId: z.string() })),
    sValidator('query', z.object({ require_qc: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/observations/:time',
    sValidator(
      'param',
      z.object({ stationId: z.string(), time: z.iso.datetime({ offset: true }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/tafs',
    sValidator('param', z.object({ stationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations/:stationId/tafs/:date/:time',
    sValidator('param', z.object({ stationId: z.string(), date: DateSchema, time: TimeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stations',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        state: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .union([StateTerritoryCodeSchema, MarineAreaCodeSchema])
                .meta({ description: 'State/territory codes and marine area codes' }),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(500)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stations/:stationId', sValidator('param', z.object({ stationId: z.string() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ATSUIdentifierSchema,
  DateSchema,
  NWSCenterWeatherServiceUnitIdSchema,
  SigmetSequenceNumberSchema,
  TimeSchema,
} from '../components'

export const aviationHandler = new Hono()
  .get(
    '/aviation/cwsus/:cwsuId',
    sValidator('param', z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas',
    sValidator('param', z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas/:date/:sequence',
    sValidator(
      'param',
      z.object({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(100),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets',
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date: DateSchema.exactOptional(),
        atsu: ATSUIdentifierSchema.exactOptional(),
        sequence: SigmetSequenceNumberSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu',
    sValidator('param', z.object({ atsu: ATSUIdentifierSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu/:date',
    sValidator('param', z.object({ atsu: ATSUIdentifierSchema, date: DateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu/:date/:time',
    sValidator(
      'param',
      z.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

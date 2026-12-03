import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas',
    sValidator('param', type({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/cwsus/:cwsuId/cwas/:date/:sequence',
    sValidator(
      'param',
      type({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets',
    sValidator(
      'query',
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'date?': DateSchema,
        'atsu?': ATSUIdentifierSchema,
        'sequence?': SigmetSequenceNumberSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu',
    sValidator('param', type({ atsu: ATSUIdentifierSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu/:date',
    sValidator('param', type({ atsu: ATSUIdentifierSchema, date: DateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aviation/sigmets/:atsu/:date/:time',
    sValidator('param', type({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema })),
    (c) => { throw new Error('Not implemented') },
  )

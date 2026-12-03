import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const formatHandler = new Hono()
  .get(
    '/:format/DriverRaceProjections/:raceid',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/driver/:driverid',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), driverid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/drivers',
    sValidator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/raceresult/:raceid',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/races/:season',
    sValidator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/series',
    sValidator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )

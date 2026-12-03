import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const formatHandler = new Hono()
  .get(
    '/:format/DriverRaceProjections/:raceid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/driver/:driverid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), driverid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/drivers',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/raceresult/:raceid',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/races/:season',
    sValidator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/series',
    sValidator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )

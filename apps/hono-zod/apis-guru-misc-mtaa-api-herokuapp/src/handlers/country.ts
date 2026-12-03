import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const countryHandler = new Hono()
  .get('/:country', sValidator('param', z.object({ country: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:country/:region',
    sValidator('param', z.object({ country: z.string(), region: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district',
    sValidator(
      'param',
      z.object({ country: z.string(), region: z.string(), district: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward',
    sValidator(
      'param',
      z.object({ country: z.string(), region: z.string(), district: z.string(), ward: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    sValidator(
      'param',
      z.object({
        country: z.string(),
        region: z.string(),
        district: z.string(),
        ward: z.string(),
        street: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

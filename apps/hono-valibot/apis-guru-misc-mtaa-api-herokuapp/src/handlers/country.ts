import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const countryHandler = new Hono()
  .get('/:country', sValidator('param', v.object({ country: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:country/:region',
    sValidator('param', v.object({ country: v.string(), region: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district',
    sValidator(
      'param',
      v.object({ country: v.string(), region: v.string(), district: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward',
    sValidator(
      'param',
      v.object({ country: v.string(), region: v.string(), district: v.string(), ward: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    sValidator(
      'param',
      v.object({
        country: v.string(),
        region: v.string(),
        district: v.string(),
        ward: v.string(),
        street: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

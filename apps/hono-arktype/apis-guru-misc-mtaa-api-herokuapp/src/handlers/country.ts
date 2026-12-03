import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const countryHandler = new Hono()
  .get('/:country', sValidator('param', type({ country: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:country/:region',
    sValidator('param', type({ country: 'string', region: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district',
    sValidator('param', type({ country: 'string', region: 'string', district: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward',
    sValidator(
      'param',
      type({ country: 'string', region: 'string', district: 'string', ward: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:country/:region/:district/:ward/:street',
    sValidator(
      'param',
      type({
        country: 'string',
        region: 'string',
        district: 'string',
        ward: 'string',
        street: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )

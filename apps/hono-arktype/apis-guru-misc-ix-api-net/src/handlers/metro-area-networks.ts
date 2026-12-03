import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metroAreaNetworksHandler = new Hono()
  .get(
    '/metro-area-networks',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'metro_area?': 'string',
        'service_provider?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metro-area-networks/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )

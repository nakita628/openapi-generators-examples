import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const connectionsHandler = new Hono()
  .get(
    '/connections',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'state?': 'string',
        'state__is_not?': 'string',
        'mode?': 'string',
        'mode__is_not?': 'string',
        'name?': 'string',
        'metro_area_network?': 'string',
        'pop?': 'string',
        'facility?': 'string',
        'external_ref?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connections/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )

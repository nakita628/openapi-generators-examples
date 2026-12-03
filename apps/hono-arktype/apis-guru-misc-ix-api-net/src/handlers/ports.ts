import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const portsHandler = new Hono()
  .get(
    '/ports',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'state?': 'string',
        'state__is_not?': 'string',
        'media_type?': 'string',
        'pop?': 'string',
        'name?': 'string',
        'external_ref?': 'string',
        'device?': 'string',
        'speed?': 'string',
        'connection?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ports/:id', sValidator('param', type({ id: type('string').describe('') })), (c) => { throw new Error('Not implemented') })

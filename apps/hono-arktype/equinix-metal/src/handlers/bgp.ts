import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const bgpHandler = new Hono()
  .get(
    '/bgp/sessions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bgp/sessions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type('boolean')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/bgp/sessions/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })

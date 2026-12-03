import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const metroAreasHandler = new Hono()
  .get(
    '/metro-areas',
    sValidator(
      'query',
      type({
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/metro-areas/:id',
    sValidator('param', type({ id: type('string').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )

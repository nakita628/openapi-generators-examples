import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const featureHandler = new Hono()
  .get(
    '/feature',
    sValidator(
      'query',
      type({
        'type?': 'string',
        'date?': type('string').and(/date/),
        'start?': type('string').and(/date/),
        'end?': type('string').and(/date/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/feature/:featureId', sValidator('param', type({ featureId: 'string' })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const marketHandler = new Hono()
  .get(
    '/market/spot/prices',
    sValidator('query', type({ 'facility?': 'string', 'plan?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/history',
    sValidator(
      'query',
      type({
        facility: 'string',
        plan: 'string',
        'metro?': 'string',
        from: 'string',
        until: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/market/spot/prices/metros',
    sValidator('query', type({ 'metro?': 'string', 'plan?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const clientsHandler = new Hono()
  .get(
    '/clients/stats',
    sValidator(
      'query',
      type({
        start_date: 'string',
        'end_date?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/:client_type/stats',
    sValidator('param', type({ client_type: "'phone' | 'tablet' | 'webmail' | 'desktop'" })),
    sValidator(
      'query',
      type({
        start_date: 'string',
        'end_date?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    ),
    sValidator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

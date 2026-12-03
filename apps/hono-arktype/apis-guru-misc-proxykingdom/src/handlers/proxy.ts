import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const proxyHandler = new Hono().get(
  '/proxy',
  sValidator(
    'query',
    type({
      'Token?': 'string',
      'Address?': 'string',
      'Port?': 'string',
      'Protocol?': 'string',
      'AccessType?': 'string',
      'ResponseTime?': 'string',
      'IsSsl?': 'string',
      'Uptime?': 'string',
      'Country?': 'string',
      'Continent?': 'string',
      'Timezone?': 'string',
      'LastTested?': 'string',
    }),
  ),
  sValidator('header', type({ correlation_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    sValidator('query', type({ namespace: 'string', healthcheck: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs',
    sValidator(
      'query',
      type({ namespace: 'string', healthcheck: 'string', pod: 'string', format: "'text'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logs/stream',
    sValidator('query', type({ namespace: 'string', healthcheck: 'string', pod: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/run',
    sValidator('query', type({ namespace: 'string', healthcheck: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

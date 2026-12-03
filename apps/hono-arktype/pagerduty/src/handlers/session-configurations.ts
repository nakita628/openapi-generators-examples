import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sessionConfigurationsHandler = new Hono()
  .get(
    '/session_configurations',
    sValidator('query', type({ 'type?': "'mobile' | 'web'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/session_configurations',
    sValidator('query', type({ type: "'mobile' | 'web'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        session_configuration: type({
          absolute_session_ttl: type('number.integer >= 600 & number.integer <= 18144000').describe(
            'Absolute session time to live in seconds',
          ),
          idle_session_ttl: type('number.integer >= 60 & number.integer <= 15552000').describe(
            'Idle session time to live in seconds',
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session_configurations',
    sValidator('query', type({ type: "'mobile' | 'web'" })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )

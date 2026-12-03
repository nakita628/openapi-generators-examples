import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .delete(
    '/integrations/:integration',
    sValidator('param', type({ integration: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .delete(
    '/integrations/:integration',
    sValidator('param', v.object({ integration: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

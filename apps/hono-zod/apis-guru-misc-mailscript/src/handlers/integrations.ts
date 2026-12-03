import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .delete(
    '/integrations/:integration',
    sValidator('param', z.object({ integration: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

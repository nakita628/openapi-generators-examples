import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/hub/list',
    sValidator('query', z.object({ kind: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/integrations/hub/:app/meta', sValidator('param', z.object({ app: z.string() })), (c) => { throw new Error('Not implemented') })

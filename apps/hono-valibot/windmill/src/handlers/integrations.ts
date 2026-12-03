import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/hub/list',
    sValidator('query', v.partial(v.object({ kind: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/integrations/hub/:app/meta', sValidator('param', v.object({ app: v.string() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    sValidator('query', v.object({ client_id: v.string() })),
    sValidator('json', v.partial(v.object({ message: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/tickets/:ticket_id',
    sValidator('param', v.object({ ticket_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    sValidator('param', v.object({ ticket_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

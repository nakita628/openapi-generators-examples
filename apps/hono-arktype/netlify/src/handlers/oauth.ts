import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    sValidator('query', type({ client_id: 'string' })),
    sValidator('json', type({ 'message?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/oauth/tickets/:ticket_id', sValidator('param', type({ ticket_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    sValidator('param', type({ ticket_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    tbValidator('query', Type.Object({ client_id: Type.String() })),
    tbValidator('json', Type.Object({ message: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/tickets/:ticket_id',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    tbValidator('param', Type.Object({ ticket_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

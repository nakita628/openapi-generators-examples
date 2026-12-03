import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .post(
    '/oauth/tickets',
    sValidator('query', z.object({ client_id: z.string() })),
    sValidator('json', z.object({ message: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/tickets/:ticket_id',
    sValidator('param', z.object({ ticket_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/tickets/:ticket_id/exchange',
    sValidator('param', z.object({ ticket_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

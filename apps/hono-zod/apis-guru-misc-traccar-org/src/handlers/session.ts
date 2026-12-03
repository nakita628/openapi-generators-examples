import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionHandler = new Hono()
  .get('/session', sValidator('query', z.object({ token: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/session',
    sValidator('form', z.object({ email: z.string(), password: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/session', (c) => { throw new Error('Not implemented') })

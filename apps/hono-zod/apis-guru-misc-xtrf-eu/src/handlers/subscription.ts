import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const subscriptionHandler = new Hono()
  .get('/subscription', (c) => { throw new Error('Not implemented') })
  .post('/subscription', (c) => { throw new Error('Not implemented') })
  .get('/subscription/supports', (c) => { throw new Error('Not implemented') })
  .delete(
    '/subscription/:subscriptionId',
    sValidator('param', z.object({ subscriptionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

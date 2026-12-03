import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const subscriptionHandler = new Hono()
  .get('/subscription', (c) => { throw new Error('Not implemented') })
  .post('/subscription', (c) => { throw new Error('Not implemented') })
  .get('/subscription/supports', (c) => { throw new Error('Not implemented') })
  .delete(
    '/subscription/:subscriptionId',
    tbValidator('param', Type.Object({ subscriptionId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountHandler = new Hono()
  .post('/account', (c) => { throw new Error('Not implemented') })
  .options('/account', (c) => { throw new Error('Not implemented') })
  .get('/account/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .options('/account/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })

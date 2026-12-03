import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const keyHandler = new Hono()
  .get('/key', sValidator('query', v.partial(v.object({ token: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/key', (c) => { throw new Error('Not implemented') })
  .options('/key', (c) => { throw new Error('Not implemented') })
  .delete('/key/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .options('/key/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })

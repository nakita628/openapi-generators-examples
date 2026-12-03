import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const listPadsHandler = new Hono()
  .get('/listPads', sValidator('query', v.partial(v.object({ groupID: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/listPads', sValidator('query', v.partial(v.object({ groupID: v.string() }))), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getPadIdHandler = new Hono()
  .get('/getPadID', sValidator('query', v.partial(v.object({ roID: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/getPadID', sValidator('query', v.partial(v.object({ roID: v.string() }))), (c) => { throw new Error('Not implemented') })

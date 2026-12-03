import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createAuthorHandler = new Hono()
  .get('/createAuthor', sValidator('query', v.partial(v.object({ name: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/createAuthor', sValidator('query', v.partial(v.object({ name: v.string() }))), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getChatHeadHandler = new Hono()
  .get('/getChatHead', sValidator('query', v.partial(v.object({ padID: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/getChatHead', sValidator('query', v.partial(v.object({ padID: v.string() }))), (c) => { throw new Error('Not implemented') })

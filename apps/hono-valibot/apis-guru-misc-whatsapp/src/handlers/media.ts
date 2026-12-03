import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mediaHandler = new Hono()
  .post('/media', (c) => { throw new Error('Not implemented') })
  .get('/media/:MediaId', sValidator('param', v.object({ MediaId: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/media/:MediaId', sValidator('param', v.object({ MediaId: v.string() })), (c) => { throw new Error('Not implemented') })

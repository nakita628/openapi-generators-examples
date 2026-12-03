import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const wantsHandler = new Hono()
  .get('/wants', (c) => { throw new Error('Not implemented') })
  .put('/wants/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/wants/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })

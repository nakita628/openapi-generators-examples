import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contractHandler = new Hono()
  .post('/contract', (c) => { throw new Error('Not implemented') })
  .options('/contract', (c) => { throw new Error('Not implemented') })
  .get('/contract/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/contract/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .options('/contract/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })

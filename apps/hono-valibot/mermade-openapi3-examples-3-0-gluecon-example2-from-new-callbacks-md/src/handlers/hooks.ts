import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hooksHandler = new Hono()
  .post('/hooks', (c) => { throw new Error('Not implemented') })
  .delete('/hooks/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })

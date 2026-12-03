import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const legsHandler = new Hono()
  .get('/legs', (c) => { throw new Error('Not implemented') })
  .delete('/legs/:leg_id', sValidator('param', v.object({ leg_id: v.string() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionHandler = new Hono()
  .get('/session/create/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/session/get/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })

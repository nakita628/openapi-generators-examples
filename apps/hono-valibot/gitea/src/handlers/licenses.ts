import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const licensesHandler = new Hono()
  .get('/licenses', (c) => { throw new Error('Not implemented') })
  .get('/licenses/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })

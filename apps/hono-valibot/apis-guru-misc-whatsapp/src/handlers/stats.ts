import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statsHandler = new Hono()
  .get('/stats/app', sValidator('query', v.partial(v.object({ format: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/stats/db', sValidator('query', v.partial(v.object({ format: v.string() }))), (c) => { throw new Error('Not implemented') })

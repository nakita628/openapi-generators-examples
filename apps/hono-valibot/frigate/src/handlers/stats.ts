import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statsHandler = new Hono()
  .get('/stats', (c) => { throw new Error('Not implemented') })
  .get('/stats/history', sValidator('query', v.partial(v.object({ keys: v.string() }))), (c) => { throw new Error('Not implemented') })

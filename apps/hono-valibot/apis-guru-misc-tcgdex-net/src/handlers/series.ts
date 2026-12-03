import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const seriesHandler = new Hono()
  .get('/series', (c) => { throw new Error('Not implemented') })
  .get('/series/:serie', sValidator('param', v.object({ serie: v.string() })), (c) => { throw new Error('Not implemented') })

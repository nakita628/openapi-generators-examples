import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const quotaHandler = new Hono()
  .get('/quota/:entity', sValidator('param', v.object({ entity: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/quota', (c) => { throw new Error('Not implemented') })

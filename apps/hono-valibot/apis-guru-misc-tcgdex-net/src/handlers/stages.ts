import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stagesHandler = new Hono()
  .get('/stages', (c) => { throw new Error('Not implemented') })
  .get('/stages/:stage', sValidator('param', v.object({ stage: v.string() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const labelHandler = new Hono()
  .get('/label/templates', (c) => { throw new Error('Not implemented') })
  .get('/label/templates/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })

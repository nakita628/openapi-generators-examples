import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const infoHandler = new Hono()
  .get('/info', (c) => { throw new Error('Not implemented') })
  .get('/info/:entry', sValidator('param', v.object({ entry: v.string() })), (c) => { throw new Error('Not implemented') })

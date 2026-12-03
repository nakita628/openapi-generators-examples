import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hpHandler = new Hono()
  .get('/hp', (c) => { throw new Error('Not implemented') })
  .get('/hp/:hp', sValidator('param', v.object({ hp: v.string() })), (c) => { throw new Error('Not implemented') })

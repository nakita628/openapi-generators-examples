import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ipHandler = new Hono()
  .get('/ip', (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4', sValidator('param', v.object({ ipv4: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4.txt', sValidator('param', v.object({ ipv4: v.string() })), (c) => { throw new Error('Not implemented') })

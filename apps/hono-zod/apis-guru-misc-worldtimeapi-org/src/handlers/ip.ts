import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ipHandler = new Hono()
  .get('/ip', (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4', sValidator('param', z.object({ ipv4: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/ip/:ipv4.txt', sValidator('param', z.object({ ipv4: z.string() })), (c) => { throw new Error('Not implemented') })

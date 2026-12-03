import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hpHandler = new Hono()
  .get('/hp', (c) => { throw new Error('Not implemented') })
  .get('/hp/:hp', sValidator('param', z.object({ hp: z.string() })), (c) => { throw new Error('Not implemented') })

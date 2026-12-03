import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sessionHandler = new Hono()
  .get('/session/create/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/session/get/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })

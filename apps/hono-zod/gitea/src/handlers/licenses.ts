import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const licensesHandler = new Hono()
  .get('/licenses', (c) => { throw new Error('Not implemented') })
  .get('/licenses/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })

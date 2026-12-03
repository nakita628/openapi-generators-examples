import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const labelHandler = new Hono()
  .get('/label/templates', (c) => { throw new Error('Not implemented') })
  .get('/label/templates/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })

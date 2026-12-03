import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stagesHandler = new Hono()
  .get('/stages', (c) => { throw new Error('Not implemented') })
  .get('/stages/:stage', sValidator('param', z.object({ stage: z.string() })), (c) => { throw new Error('Not implemented') })

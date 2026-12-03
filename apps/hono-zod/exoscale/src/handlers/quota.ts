import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const quotaHandler = new Hono()
  .get('/quota/:entity', sValidator('param', z.object({ entity: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/quota', (c) => { throw new Error('Not implemented') })

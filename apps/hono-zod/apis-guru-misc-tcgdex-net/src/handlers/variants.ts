import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const variantsHandler = new Hono()
  .get('/variants', (c) => { throw new Error('Not implemented') })
  .get('/variants/:variant', sValidator('param', z.object({ variant: z.string() })), (c) => { throw new Error('Not implemented') })

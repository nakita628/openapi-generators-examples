import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const typesHandler = new Hono()
  .get('/types', (c) => { throw new Error('Not implemented') })
  .get('/types/:type', sValidator('param', z.object({ type: z.string() })), (c) => { throw new Error('Not implemented') })

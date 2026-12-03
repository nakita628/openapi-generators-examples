import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const legsHandler = new Hono()
  .get('/legs', (c) => { throw new Error('Not implemented') })
  .delete('/legs/:leg_id', sValidator('param', z.object({ leg_id: z.string() })), (c) => { throw new Error('Not implemented') })

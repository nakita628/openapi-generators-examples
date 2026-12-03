import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const mediaHandler = new Hono()
  .post('/media', (c) => { throw new Error('Not implemented') })
  .get('/media/:MediaId', sValidator('param', z.object({ MediaId: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/media/:MediaId', sValidator('param', z.object({ MediaId: z.string() })), (c) => { throw new Error('Not implemented') })

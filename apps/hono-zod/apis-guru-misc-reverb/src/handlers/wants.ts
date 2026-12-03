import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const wantsHandler = new Hono()
  .get('/wants', (c) => { throw new Error('Not implemented') })
  .put('/wants/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/wants/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

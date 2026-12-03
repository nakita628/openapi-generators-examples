import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hooksHandler = new Hono()
  .post('/hooks', (c) => { throw new Error('Not implemented') })
  .delete('/hooks/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const defenderHandler = new Hono()
  .get('/defender/hosts', (c) => { throw new Error('Not implemented') })
  .get('/defender/hosts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/defender/hosts/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

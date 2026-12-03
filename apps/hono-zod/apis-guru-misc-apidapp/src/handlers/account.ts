import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountHandler = new Hono()
  .post('/account', (c) => { throw new Error('Not implemented') })
  .options('/account', (c) => { throw new Error('Not implemented') })
  .get('/account/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .options('/account/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

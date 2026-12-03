import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const contractHandler = new Hono()
  .post('/contract', (c) => { throw new Error('Not implemented') })
  .options('/contract', (c) => { throw new Error('Not implemented') })
  .get('/contract/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/contract/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .options('/contract/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })

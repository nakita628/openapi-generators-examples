import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const keyHandler = new Hono()
  .get('/key', sValidator('query', z.object({ token: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post('/key', (c) => { throw new Error('Not implemented') })
  .options('/key', (c) => { throw new Error('Not implemented') })
  .delete('/key/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .options('/key/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })

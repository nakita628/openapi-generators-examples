import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeyRequestSchema } from '../components'

export const authHandler = new Hono()
  .get('/auth/apiKey', (c) => { throw new Error('Not implemented') })
  .post('/auth/apiKey', sValidator('json', ApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/apiKey/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/auth/token', (c) => { throw new Error('Not implemented') })
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })

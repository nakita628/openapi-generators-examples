import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApiKeyRequestSchema } from '../components'

export const authHandler = new Hono()
  .get('/auth/apiKey', (c) => { throw new Error('Not implemented') })
  .post('/auth/apiKey', sValidator('json', ApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/apiKey/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/auth/token', (c) => { throw new Error('Not implemented') })
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })

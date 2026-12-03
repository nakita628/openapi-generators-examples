import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ApiKeyRequestSchema } from '../components'

export const authHandler = new Hono()
  .get('/auth/apiKey', (c) => { throw new Error('Not implemented') })
  .post('/auth/apiKey', tbValidator('json', ApiKeyRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/apiKey/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post('/auth/token', (c) => { throw new Error('Not implemented') })
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })

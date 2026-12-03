import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeyCreateRequestSchema } from '../components'

export const apiKeysHandler = new Hono()
  .get('/api_keys', (c) => { throw new Error('Not implemented') })
  .post('/api_keys', sValidator('json', ApiKeyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api_keys/:key_id',
    sValidator('param', z.object({ key_id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )

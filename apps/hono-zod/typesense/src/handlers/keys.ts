import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ApiKeySchemaSchema } from '../components'

export const keysHandler = new Hono()
  .get('/keys', (c) => { throw new Error('Not implemented') })
  .post('/keys', sValidator('json', ApiKeySchemaSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/keys/:keyId',
    sValidator('param', z.object({ keyId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:keyId',
    sValidator('param', z.object({ keyId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateSecretRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:api_key/secrets',
    sValidator('param', z.object({ api_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:api_key/secrets',
    sValidator('param', z.object({ api_key: z.string() })),
    sValidator('json', CreateSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator('param', z.object({ api_key: z.string(), secret_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator('param', z.object({ api_key: z.string(), secret_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )

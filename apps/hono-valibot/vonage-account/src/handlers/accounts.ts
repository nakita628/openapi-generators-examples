import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateSecretRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:api_key/secrets',
    sValidator('param', v.object({ api_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:api_key/secrets',
    sValidator('param', v.object({ api_key: v.string() })),
    sValidator('json', CreateSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator('param', v.object({ api_key: v.string(), secret_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator('param', v.object({ api_key: v.string(), secret_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )

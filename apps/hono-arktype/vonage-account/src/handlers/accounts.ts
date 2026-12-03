import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateSecretRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .get('/accounts/:api_key/secrets', sValidator('param', type({ api_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/accounts/:api_key/secrets',
    sValidator('param', type({ api_key: 'string' })),
    sValidator('json', CreateSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator('param', type({ api_key: 'string', secret_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:api_key/secrets/:secret_id',
    sValidator('param', type({ api_key: 'string', secret_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )

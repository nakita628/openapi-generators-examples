import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateSecretRequestSchema } from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:api_key/secrets',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/:api_key/secrets',
    tbValidator('param', Type.Object({ api_key: Type.String() })),
    tbValidator('json', CreateSecretRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:api_key/secrets/:secret_id',
    tbValidator('param', Type.Object({ api_key: Type.String(), secret_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:api_key/secrets/:secret_id',
    tbValidator('param', Type.Object({ api_key: Type.String(), secret_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

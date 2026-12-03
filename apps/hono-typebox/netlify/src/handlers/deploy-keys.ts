import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deployKeysHandler = new Hono()
  .get('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .post('/deploy_keys', (c) => { throw new Error('Not implemented') })
  .get(
    '/deploy_keys/:key_id',
    tbValidator('param', Type.Object({ key_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deploy_keys/:key_id',
    tbValidator('param', Type.Object({ key_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )

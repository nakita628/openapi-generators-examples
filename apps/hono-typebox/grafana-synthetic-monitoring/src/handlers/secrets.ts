import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get('/secrets', (c) => { throw new Error('Not implemented') })
  .post('/secrets', tbValidator('json', SecretSchema), (c) => { throw new Error('Not implemented') })
  .get('/secrets/find_by_labels', (c) => { throw new Error('Not implemented') })
  .get('/secrets/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/secrets/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/secrets/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get('/secrets/:id/decrypt', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })

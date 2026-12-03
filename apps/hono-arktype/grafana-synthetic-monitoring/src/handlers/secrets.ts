import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SecretSchema } from '../components'

export const secretsHandler = new Hono()
  .get('/secrets', (c) => { throw new Error('Not implemented') })
  .post('/secrets', sValidator('json', SecretSchema), (c) => { throw new Error('Not implemented') })
  .get('/secrets/find_by_labels', (c) => { throw new Error('Not implemented') })
  .get('/secrets/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/secrets/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', SecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/secrets/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/secrets/:id/decrypt', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SecretsSchema } from '../components'

export const secretHandler = new Hono()
  .get('/secret/', (c) => { throw new Error('Not implemented') })
  .put('/secret/', tbValidator('json', SecretsSchema), (c) => { throw new Error('Not implemented') })
  .post('/secret/', tbValidator('json', SecretsSchema), (c) => { throw new Error('Not implemented') })
  .get('/secret/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/secret/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SecretsSchema } from '../components'

export const secretHandler = new Hono()
  .get('/secret/', (c) => { throw new Error('Not implemented') })
  .put('/secret/', sValidator('json', SecretsSchema), (c) => { throw new Error('Not implemented') })
  .post('/secret/', sValidator('json', SecretsSchema), (c) => { throw new Error('Not implemented') })
  .get('/secret/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/secret/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SecretsSchema } from '../components'

export const secretHandler = new Hono()
  .get('/secret/', (c) => { throw new Error('Not implemented') })
  .put('/secret/', sValidator('json', SecretsSchema), (c) => { throw new Error('Not implemented') })
  .post('/secret/', sValidator('json', SecretsSchema), (c) => { throw new Error('Not implemented') })
  .get('/secret/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/secret/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })

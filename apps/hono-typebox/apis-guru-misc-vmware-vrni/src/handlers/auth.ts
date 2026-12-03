import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserCredentialSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/token', tbValidator('json', UserCredentialSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })

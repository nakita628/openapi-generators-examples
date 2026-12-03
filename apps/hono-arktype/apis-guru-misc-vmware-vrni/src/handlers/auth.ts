import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UserCredentialSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/token', sValidator('json', UserCredentialSchema), (c) => { throw new Error('Not implemented') })
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })

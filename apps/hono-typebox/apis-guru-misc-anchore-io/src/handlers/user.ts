import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AccessCredentialSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/credentials', (c) => { throw new Error('Not implemented') })
  .post('/user/credentials', tbValidator('json', AccessCredentialSchema), (c) => { throw new Error('Not implemented') })

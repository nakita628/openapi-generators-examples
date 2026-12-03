import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserUpdateContentSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .post('/me', tbValidator('json', UserUpdateContentSchema), (c) => { throw new Error('Not implemented') })

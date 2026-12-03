import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { UserSchema } from '../components'

export const requestBodyHandler = new Hono()
  .put('/requestBody', tbValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .post('/requestBody', tbValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .patch('/requestBody', tbValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })

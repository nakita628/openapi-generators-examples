import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { UserSchema } from '../components'

export const requestBodyHandler = new Hono()
  .put('/requestBody', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .post('/requestBody', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .patch('/requestBody', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserUpdateContentSchema } from '../components'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .post('/me', sValidator('json', Schema.toStandardSchemaV1(UserUpdateContentSchema)), (c) => { throw new Error('Not implemented') })

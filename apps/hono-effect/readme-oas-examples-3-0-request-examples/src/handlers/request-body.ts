import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const requestBodyHandler = new Hono()
  .put('/requestBody', sValidator('json', Schema.toStandardSchemaV1(UserSchema)), (c) => { throw new Error('Not implemented') })
  .post('/requestBody', sValidator('json', Schema.toStandardSchemaV1(UserSchema)), (c) => { throw new Error('Not implemented') })
  .patch('/requestBody', sValidator('json', Schema.toStandardSchemaV1(UserSchema)), (c) => { throw new Error('Not implemented') })

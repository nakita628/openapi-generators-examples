import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserSchema, NameSearchSchema } from '../components'

export const usersHandler = new Hono()
  .post('/users', sValidator('json', Schema.toStandardSchemaV1(UserSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/search', sValidator('json', Schema.toStandardSchemaV1(NameSearchSchema)), (c) => { throw new Error('Not implemented') })

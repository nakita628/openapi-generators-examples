import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserSchema } from '../components'

export const userHandler = new Hono()
  .post('/user', sValidator('json', Schema.toStandardSchemaV1(UserSchema)), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/createWithArray',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/createWithList',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(UserSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/login',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, password: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/user/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AppPostUsersBodySchema,
  AppPutPasswordBodySchema,
  AppPutRoleBodySchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users', (c) => { throw new Error('Not implemented') })
  .post('/users', sValidator('json', Schema.toStandardSchemaV1(AppPostUsersBodySchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:username',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/password',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppPutPasswordBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:username/role',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AppPutRoleBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )

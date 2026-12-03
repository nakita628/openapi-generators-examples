import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CreateUserRequestBodySchema,
  LoginAdminRequestBodySchema,
  UpdateUserRequestBodySchema,
} from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    sValidator('json', Schema.toStandardSchemaV1(CreateUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/login',
    sValidator('json', Schema.toStandardSchemaV1(LoginAdminRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:UserUsername',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:UserUsername',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:UserUsername',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ UserUsername: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CredentialsSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', Schema.toStandardSchemaV1(CredentialsSchema)), (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/logout/:token',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/:token/basicuserinformation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LoginSchema, TokenBodySchema } from '../components'

export const enterpriseHandler = new Hono()
  .post(
    '/enterprise/auth/obtain/',
    sValidator('json', Schema.toStandardSchemaV1(LoginSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/refresh/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/revoke/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enterprise/auth/verify/',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )

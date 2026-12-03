import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CheckPasswordStrengthNewUserRequestBodySchema,
  UserPasswordResetRequestBodySchema,
  UserPasswordResetRequestRequestBodySchema,
} from '../components'

export const userHandler = new Hono()
  .post(
    '/user/password_strength',
    sValidator('json', Schema.toStandardSchemaV1(CheckPasswordStrengthNewUserRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:user_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/password_reset/:verification_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ verification_code: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UserPasswordResetRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/password_reset_request',
    sValidator('json', Schema.toStandardSchemaV1(UserPasswordResetRequestRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/verify_email/:verification_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ verification_code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credit_code/:credit_code',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ credit_code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )

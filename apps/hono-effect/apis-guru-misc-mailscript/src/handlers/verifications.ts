import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../components'

export const verificationsHandler = new Hono()
  .get('/verifications', (c) => { throw new Error('Not implemented') })
  .post(
    '/verifications',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verifications/:verification/verify',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ verification: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Union([VerifyEmailRequestSchema, VerifySmsRequestSchema])),
    ),
    (c) => { throw new Error('Not implemented') },
  )

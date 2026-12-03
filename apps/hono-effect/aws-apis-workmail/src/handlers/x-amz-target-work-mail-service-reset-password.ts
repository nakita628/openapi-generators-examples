import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ResetPasswordRequestSchema } from '../components'

export const xAmzTargetWorkMailServiceResetPasswordHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ResetPassword',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('WorkMailService.ResetPassword'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ResetPasswordRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

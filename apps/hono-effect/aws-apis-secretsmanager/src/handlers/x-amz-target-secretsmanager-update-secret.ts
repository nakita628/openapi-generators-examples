import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UpdateSecretRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerUpdateSecretHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.UpdateSecret',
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
        'x-amz-target': Schema.Literal('secretsmanager.UpdateSecret'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(UpdateSecretRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

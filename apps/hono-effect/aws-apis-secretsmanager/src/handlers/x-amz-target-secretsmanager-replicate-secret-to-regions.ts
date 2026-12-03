import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReplicateSecretToRegionsRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerReplicateSecretToRegionsHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.ReplicateSecretToRegions',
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
        'x-amz-target': Schema.Literal('secretsmanager.ReplicateSecretToRegions'),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ReplicateSecretToRegionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)

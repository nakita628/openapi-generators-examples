import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { PutSecretValueRequestSchema } from '../components'

export const xAmzTargetSecretsmanagerPutSecretValueHandler = new Hono().post(
  '/#X-Amz-Target=secretsmanager.PutSecretValue',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
      'x-amz-target': Type.Literal('secretsmanager.PutSecretValue'),
    }),
  ),
  tbValidator('json', PutSecretValueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

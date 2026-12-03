import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteReplicationConfigurationTemplateHandler = new Hono().post(
  '/DeleteReplicationConfigurationTemplate',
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
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      replicationConfigurationTemplateID: Type.String({
        pattern: '^rct-[0-9a-zA-Z]{17}$',
        minLength: 21,
        maxLength: 21,
        description:
          'Request to delete Replication Configuration Template from service by Replication Configuration Template ID.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

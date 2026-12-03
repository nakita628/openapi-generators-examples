import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateServiceSyncConfigInputSchema } from '../components'

export const xAmzTargetAwsProton20200720CreateServiceSyncConfigHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateServiceSyncConfig',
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
      'x-amz-target': Type.Literal('AwsProton20200720.CreateServiceSyncConfig'),
    }),
  ),
  tbValidator('json', CreateServiceSyncConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)

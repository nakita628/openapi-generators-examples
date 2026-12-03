import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateVolumeFromBackupRequestSchema } from '../components'

export const xAmzTargetAwsSimbaApiServiceV20180301CreateVolumeFromBackupHandler = new Hono().post(
  '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateVolumeFromBackup',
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
      'x-amz-target': Type.Literal('AWSSimbaAPIService_v20180301.CreateVolumeFromBackup'),
    }),
  ),
  tbValidator('json', CreateVolumeFromBackupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

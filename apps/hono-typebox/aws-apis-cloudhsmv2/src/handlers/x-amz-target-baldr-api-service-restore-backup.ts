import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { RestoreBackupRequestSchema } from '../components'

export const xAmzTargetBaldrApiServiceRestoreBackupHandler = new Hono().post(
  '/#X-Amz-Target=BaldrApiService.RestoreBackup',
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
      'x-amz-target': Type.Literal('BaldrApiService.RestoreBackup'),
    }),
  ),
  tbValidator('json', RestoreBackupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

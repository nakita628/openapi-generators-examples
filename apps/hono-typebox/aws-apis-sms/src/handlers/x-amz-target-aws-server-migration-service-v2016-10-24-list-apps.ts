import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListAppsRequestSchema } from '../components'

export const xAmzTargetAwsServerMigrationServiceV20161024ListAppsHandler = new Hono().post(
  '/#X-Amz-Target=AWSServerMigrationService_V2016_10_24.ListApps',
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
      'x-amz-target': Type.Literal('AWSServerMigrationService_V2016_10_24.ListApps'),
    }),
  ),
  tbValidator('json', ListAppsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

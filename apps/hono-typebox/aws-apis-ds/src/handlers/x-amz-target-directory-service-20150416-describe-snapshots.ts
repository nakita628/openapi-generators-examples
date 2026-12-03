import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeSnapshotsRequestSchema } from '../components'

export const xAmzTargetDirectoryService20150416DescribeSnapshotsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.DescribeSnapshots',
  tbValidator(
    'query',
    Type.Object({ Limit: Type.Optional(Type.String()), NextToken: Type.Optional(Type.String()) }),
  ),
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
      'x-amz-target': Type.Literal('DirectoryService_20150416.DescribeSnapshots'),
    }),
  ),
  tbValidator('json', DescribeSnapshotsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

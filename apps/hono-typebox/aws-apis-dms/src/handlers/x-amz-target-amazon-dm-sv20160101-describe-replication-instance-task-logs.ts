import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeReplicationInstanceTaskLogsMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101DescribeReplicationInstanceTaskLogsHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
    tbValidator(
      'query',
      Type.Object({
        MaxRecords: Type.Optional(Type.String()),
        Marker: Type.Optional(Type.String()),
      }),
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
        'x-amz-target': Type.Literal('AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs'),
      }),
    ),
    tbValidator('json', DescribeReplicationInstanceTaskLogsMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )

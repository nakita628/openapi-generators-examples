import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetPartitionIndexesRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetPartitionIndexesHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetPartitionIndexes',
  tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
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
      'x-amz-target': Type.Literal('AWSGlue.GetPartitionIndexes'),
    }),
  ),
  tbValidator('json', GetPartitionIndexesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

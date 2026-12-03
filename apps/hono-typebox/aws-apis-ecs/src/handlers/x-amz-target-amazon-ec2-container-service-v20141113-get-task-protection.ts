import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetTaskProtectionRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113GetTaskProtectionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.GetTaskProtection',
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
      'x-amz-target': Type.Literal('AmazonEC2ContainerServiceV20141113.GetTaskProtection'),
    }),
  ),
  tbValidator('json', GetTaskProtectionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

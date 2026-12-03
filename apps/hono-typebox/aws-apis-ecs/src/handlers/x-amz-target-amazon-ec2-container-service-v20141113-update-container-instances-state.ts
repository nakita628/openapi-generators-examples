import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { UpdateContainerInstancesStateRequestSchema } from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateContainerInstancesStateHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState',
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
        'x-amz-target': Type.Literal(
          'AmazonEC2ContainerServiceV20141113.UpdateContainerInstancesState',
        ),
      }),
    ),
    tbValidator('json', UpdateContainerInstancesStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

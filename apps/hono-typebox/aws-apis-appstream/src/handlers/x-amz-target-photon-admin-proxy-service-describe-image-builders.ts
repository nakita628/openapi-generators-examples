import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DescribeImageBuildersRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeImageBuildersHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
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
      'x-amz-target': Type.Literal('PhotonAdminProxyService.DescribeImageBuilders'),
    }),
  ),
  tbValidator('json', DescribeImageBuildersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

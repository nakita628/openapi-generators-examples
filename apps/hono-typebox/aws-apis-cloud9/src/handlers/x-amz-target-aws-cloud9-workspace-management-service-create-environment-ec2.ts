import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateEnvironmentEC2RequestSchema } from '../components'

export const xAmzTargetAwsCloud9WorkspaceManagementServiceCreateEnvironmentEc2Handler =
  new Hono().post(
    '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2',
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
        'x-amz-target': Type.Literal('AWSCloud9WorkspaceManagementService.CreateEnvironmentEC2'),
      }),
    ),
    tbValidator('json', CreateEnvironmentEC2RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

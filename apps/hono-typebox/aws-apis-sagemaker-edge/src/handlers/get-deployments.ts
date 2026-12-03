import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const getDeploymentsHandler = new Hono().post(
  '/GetDeployments',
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
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      DeviceName: Type.String({
        pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
        minLength: 1,
        maxLength: 63,
        description:
          'The unique name of the device you want to get the configuration of active deployments from.',
      }),
      DeviceFleetName: Type.String({
        pattern: '^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$',
        minLength: 1,
        maxLength: 63,
        description: 'The name of the fleet that the device belongs to.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

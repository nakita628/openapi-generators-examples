import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteLaunchConfigurationTemplateHandler = new Hono().post(
  '/DeleteLaunchConfigurationTemplate',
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
      launchConfigurationTemplateID: Type.String({
        pattern: '^lct-[0-9a-zA-Z]{17}$',
        minLength: 21,
        maxLength: 21,
        description: 'ID of resource to be deleted.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

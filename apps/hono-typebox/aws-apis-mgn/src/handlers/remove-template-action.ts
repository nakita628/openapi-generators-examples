import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const removeTemplateActionHandler = new Hono().post(
  '/RemoveTemplateAction',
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
      actionID: Type.String({
        pattern: '[0-9a-zA-Z]$',
        minLength: 1,
        maxLength: 64,
        description: 'Template post migration custom action ID to remove.',
      }),
      launchConfigurationTemplateID: Type.String({
        pattern: '^lct-[0-9a-zA-Z]{17}$',
        minLength: 21,
        maxLength: 21,
        description:
          'Launch configuration template ID of the post migration custom action to remove.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

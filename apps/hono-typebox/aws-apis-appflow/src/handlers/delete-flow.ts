import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteFlowHandler = new Hono().post(
  '/delete-flow',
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
      flowName: Type.String({
        pattern: '[a-zA-Z0-9][\\w!@#.-]+',
        maxLength: 256,
        description:
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
      }),
      forceDelete: Type.Optional(
        Type.Boolean({
          description:
            ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

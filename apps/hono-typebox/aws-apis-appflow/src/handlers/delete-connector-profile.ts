import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const deleteConnectorProfileHandler = new Hono().post(
  '/delete-connector-profile',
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
      connectorProfileName: Type.String({
        pattern: '[\\w/!@#+=.-]+',
        maxLength: 256,
        description:
          ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
      }),
      forceDelete: Type.Optional(
        Type.Boolean({
          description:
            ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

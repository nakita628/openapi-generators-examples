import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const unregisterConnectorHandler = new Hono().post(
  '/unregister-connector',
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
      connectorLabel: Type.String({
        pattern: '[a-zA-Z0-9][\\w!@#.-]+',
        maxLength: 256,
        description:
          'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
      }),
      forceDelete: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

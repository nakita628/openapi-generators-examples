import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConnectorProfilePropertiesSchema, ConnectorProfileCredentialsSchema } from '../components'

export const updateConnectorProfileHandler = new Hono().post(
  '/update-connector-profile',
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
          ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
      }),
      connectionMode: Type.Union([Type.Literal('Public'), Type.Literal('Private')], {
        description: ' Indicates the connection mode and if it is public or private. ',
      }),
      connectorProfileConfig: Type.Object(
        {
          connectorProfileProperties: Type.Optional(
            Type.Intersect([
              ConnectorProfilePropertiesSchema,
              Type.Any({
                description: ' The connector-specific properties of the profile configuration. ',
              }),
            ]),
          ),
          connectorProfileCredentials: Type.Optional(
            Type.Intersect([
              ConnectorProfileCredentialsSchema,
              Type.Any({
                description: ' The connector-specific credentials required by each connector. ',
              }),
            ]),
          ),
        },
        {
          description:
            ' Defines the connector-specific configuration and credentials for the connector profile. ',
        },
      ),
      clientToken: Type.Optional(
        Type.String({
          pattern: '[ -~]+',
          minLength: 1,
          maxLength: 256,
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

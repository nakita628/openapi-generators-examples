import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { LambdaConnectorProvisioningConfigSchema } from '../components'

export const registerConnectorHandler = new Hono().post(
  '/register-connector',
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
      connectorLabel: Type.Optional(
        Type.String({
          pattern: '[a-zA-Z0-9][\\w!@#.-]+',
          maxLength: 256,
          description:
            ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        }),
      ),
      description: Type.Optional(
        Type.String({
          pattern: '[\\s\\w/!@#+=.-]*',
          maxLength: 1024,
          description: "A description about the connector that's being registered.",
        }),
      ),
      connectorProvisioningType: Type.Optional(
        Type.Literal('LAMBDA', {
          description: 'The type of provisioning that the connector supports, such as Lambda.',
        }),
      ),
      connectorProvisioningConfig: Type.Optional(
        Type.Object(
          {
            lambda: Type.Optional(
              Type.Intersect([
                LambdaConnectorProvisioningConfigSchema,
                Type.Any({
                  description:
                    'Contains information about the configuration of the lambda which is being registered as the connector.',
                }),
              ]),
            ),
          },
          {
            description:
              'Contains information about the configuration of the connector being registered.',
          },
        ),
      ),
      clientToken: Type.Optional(
        Type.String({
          pattern: '[ -~]+',
          minLength: 1,
          maxLength: 256,
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

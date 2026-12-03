import { t, type UnwrapSchema } from 'elysia'
import { LambdaConnectorProvisioningConfigSchema } from '../../components/schemas'

export const UpdateConnectorRegistrationModel = {
  UpdateConnectorRegistrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConnectorRegistrationBody: t.Object({
    connectorLabel: t.String({
      pattern: '[a-zA-Z0-9][\\w!@#.-]+',
      maxLength: 256,
      description:
        'The name of the connector. The name is unique for each connector registration in your AWS account.',
    }),
    description: t.Optional(
      t.String({
        pattern: '[\\s\\w/!@#+=.-]*',
        maxLength: 1024,
        description: "A description about the update that you're applying to the connector.",
      }),
    ),
    connectorProvisioningConfig: t.Optional(
      t.Object(
        { lambda: t.Optional(t.Intersect([LambdaConnectorProvisioningConfigSchema, t.Unknown()])) },
        {
          description:
            'Contains information about the configuration of the connector being registered.',
        },
      ),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '[ -~]+',
        minLength: 1,
        maxLength: 256,
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
      }),
    ),
  }),
} as const

export type UpdateConnectorRegistrationModel = {
  [k in keyof typeof UpdateConnectorRegistrationModel]: UnwrapSchema<
    (typeof UpdateConnectorRegistrationModel)[k]
  >
}

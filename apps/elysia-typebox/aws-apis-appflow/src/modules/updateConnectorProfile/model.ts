import { t, type UnwrapSchema } from 'elysia'
import {
  ConnectorProfileCredentialsSchema,
  ConnectorProfilePropertiesSchema,
} from '../../components/schemas'

export const UpdateConnectorProfileModel = {
  UpdateConnectorProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateConnectorProfileBody: t.Object({
    connectorProfileName: t.String({
      pattern: '[\\w/!@#+=.-]+',
      maxLength: 256,
      description:
        ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
    }),
    connectionMode: t.UnionEnum(['Public', 'Private'], {
      description: ' Indicates the connection mode and if it is public or private. ',
      default: undefined,
    }),
    connectorProfileConfig: t.Object(
      {
        connectorProfileProperties: t.Optional(
          t.Intersect([ConnectorProfilePropertiesSchema, t.Unknown()]),
        ),
        connectorProfileCredentials: t.Optional(
          t.Intersect([ConnectorProfileCredentialsSchema, t.Unknown()]),
        ),
      },
      {
        description:
          ' Defines the connector-specific configuration and credentials for the connector profile. ',
      },
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '[ -~]+',
        minLength: 1,
        maxLength: 256,
        description:
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
      }),
    ),
  }),
} as const

export type UpdateConnectorProfileModel = {
  [k in keyof typeof UpdateConnectorProfileModel]: UnwrapSchema<
    (typeof UpdateConnectorProfileModel)[k]
  >
}

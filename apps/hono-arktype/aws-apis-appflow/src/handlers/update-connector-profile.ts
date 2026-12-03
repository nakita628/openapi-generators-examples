import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ConnectorProfilePropertiesSchema, ConnectorProfileCredentialsSchema } from '../components'

export const updateConnectorProfileHandler = new Hono().post(
  '/update-connector-profile',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  sValidator(
    'json',
    type({
      connectorProfileName: type('string')
        .and(/[\w\/!@#+=.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        ),
      connectionMode: type("'Public' | 'Private'").describe(
        ' Indicates the connection mode and if it is public or private. ',
      ),
      connectorProfileConfig: type({
        'connectorProfileProperties?': type(ConnectorProfilePropertiesSchema).and(
          type('unknown').describe(
            ' The connector-specific properties of the profile configuration. ',
          ),
        ),
        'connectorProfileCredentials?': type(ConnectorProfileCredentialsSchema).and(
          type('unknown').describe(
            ' The connector-specific credentials required by each connector. ',
          ),
        ),
      }).describe(
        ' Defines the connector-specific configuration and credentials for the connector profile. ',
      ),
      'clientToken?': type('string')
        .and(/[ -~]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConnectorProfilePropertiesSchema, ConnectorProfileCredentialsSchema } from '../components'

export const updateConnectorProfileHandler = new Hono().post(
  '/update-connector-profile',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      connectorProfileName: z
        .string()
        .regex(/[\w\/!@#+=.-]+/)
        .max(256)
        .meta({
          description:
            ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
        }),
      connectionMode: z
        .enum(['Public', 'Private'])
        .meta({ description: ' Indicates the connection mode and if it is public or private. ' }),
      connectorProfileConfig: z
        .object({
          connectorProfileProperties: z
            .intersection(
              ConnectorProfilePropertiesSchema,
              z
                .any()
                .meta({
                  description: ' The connector-specific properties of the profile configuration. ',
                }),
            )
            .exactOptional(),
          connectorProfileCredentials: z
            .intersection(
              ConnectorProfileCredentialsSchema,
              z
                .any()
                .meta({
                  description: ' The connector-specific credentials required by each connector. ',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            ' Defines the connector-specific configuration and credentials for the connector profile. ',
        }),
      clientToken: z
        .string()
        .regex(/[ -~]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

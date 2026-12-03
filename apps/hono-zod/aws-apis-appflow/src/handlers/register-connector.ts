import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LambdaConnectorProvisioningConfigSchema } from '../components'

export const registerConnectorHandler = new Hono().post(
  '/register-connector',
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
      connectorLabel: z
        .string()
        .regex(/[a-zA-Z0-9][\w!@#.-]+/)
        .max(256)
        .meta({
          description:
            ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
        })
        .exactOptional(),
      description: z
        .string()
        .regex(/[\s\w\/!@#+=.-]*/)
        .max(1024)
        .meta({ description: "A description about the connector that's being registered." })
        .exactOptional(),
      connectorProvisioningType: z
        .literal('LAMBDA')
        .meta({
          description: 'The type of provisioning that the connector supports, such as Lambda.',
        })
        .exactOptional(),
      connectorProvisioningConfig: z
        .object({
          lambda: z
            .intersection(
              LambdaConnectorProvisioningConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Contains information about the configuration of the lambda which is being registered as the connector.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Contains information about the configuration of the connector being registered.',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/[ -~]+/)
        .min(1)
        .max(256)
        .meta({
          description:
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

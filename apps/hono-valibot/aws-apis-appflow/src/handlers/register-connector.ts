import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { LambdaConnectorProvisioningConfigSchema } from '../components'

export const registerConnectorHandler = new Hono().post(
  '/register-connector',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        connectorLabel: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
          v.description(
            ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\w\/!@#+=.-]*/), v.maxCodePoints(1024)),
          v.description("A description about the connector that's being registered."),
        ),
        connectorProvisioningType: v.pipe(
          v.literal('LAMBDA'),
          v.description('The type of provisioning that the connector supports, such as Lambda.'),
        ),
        connectorProvisioningConfig: v.pipe(
          v.partial(
            v.object({
              lambda: v.intersect([
                LambdaConnectorProvisioningConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Contains information about the configuration of the lambda which is being registered as the connector.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Contains information about the configuration of the connector being registered.',
          ),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/[ -~]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

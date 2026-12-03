import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DisableAwsNetworkPerformanceMetricSubscriptionResultSchema } from '../components'

export const actionDisableAwsNetworkPerformanceMetricSubscriptionHandler = new Hono()
  .get(
    '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    describeRoute({
      operationId: 'GET_DisableAwsNetworkPerformanceMetricSubscription',
      description: 'Disables Infrastructure Performance metric subscriptions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DisableAwsNetworkPerformanceMetricSubscriptionResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'Source?': 'string',
        'Destination?': 'string',
        'Metric?': "'aggregate-latency'",
        'Statistic?': "'p50'",
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DisableAwsNetworkPerformanceMetricSubscription'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DisableAwsNetworkPerformanceMetricSubscription',
    describeRoute({
      operationId: 'POST_DisableAwsNetworkPerformanceMetricSubscription',
      description: 'Disables Infrastructure Performance metric subscriptions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DisableAwsNetworkPerformanceMetricSubscriptionResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DisableAwsNetworkPerformanceMetricSubscription'", Version: "'2016-11-15'" }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )

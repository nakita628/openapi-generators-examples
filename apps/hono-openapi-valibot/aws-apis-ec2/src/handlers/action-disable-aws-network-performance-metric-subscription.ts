import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Source: v.optional(v.string()),
        Destination: v.optional(v.string()),
        Metric: v.optional(v.literal('aggregate-latency')),
        Statistic: v.optional(v.literal('p50')),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DisableAwsNetworkPerformanceMetricSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
      v.object({
        Action: v.literal('DisableAwsNetworkPerformanceMetricSubscription'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )

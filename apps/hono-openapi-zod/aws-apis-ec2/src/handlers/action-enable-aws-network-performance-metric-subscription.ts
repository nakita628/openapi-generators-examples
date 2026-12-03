import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EnableAwsNetworkPerformanceMetricSubscriptionResultSchema } from '../components'

export const actionEnableAwsNetworkPerformanceMetricSubscriptionHandler = new Hono()
  .get(
    '/#Action=EnableAwsNetworkPerformanceMetricSubscription',
    describeRoute({
      operationId: 'GET_EnableAwsNetworkPerformanceMetricSubscription',
      description: 'Enables Infrastructure Performance subscriptions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(EnableAwsNetworkPerformanceMetricSubscriptionResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Source: z.string().exactOptional(),
        Destination: z.string().exactOptional(),
        Metric: z.literal('aggregate-latency').exactOptional(),
        Statistic: z.literal('p50').exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('EnableAwsNetworkPerformanceMetricSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableAwsNetworkPerformanceMetricSubscription',
    describeRoute({
      operationId: 'POST_EnableAwsNetworkPerformanceMetricSubscription',
      description: 'Enables Infrastructure Performance subscriptions.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(EnableAwsNetworkPerformanceMetricSubscriptionResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('EnableAwsNetworkPerformanceMetricSubscription'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )

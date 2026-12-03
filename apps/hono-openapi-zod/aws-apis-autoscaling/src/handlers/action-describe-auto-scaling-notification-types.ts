import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceContentionFaultSchema,
  DescribeAutoScalingNotificationTypesAnswerSchema,
} from '../components'

export const actionDescribeAutoScalingNotificationTypesHandler = new Hono()
  .get(
    '/#Action=DescribeAutoScalingNotificationTypes',
    describeRoute({
      operationId: 'GET_DescribeAutoScalingNotificationTypes',
      description:
        'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeAutoScalingNotificationTypesAnswerSchema) },
          },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeAutoScalingNotificationTypes'),
        Version: z.literal('2011-01-01'),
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
    '/#Action=DescribeAutoScalingNotificationTypes',
    describeRoute({
      operationId: 'POST_DescribeAutoScalingNotificationTypes',
      description:
        'Describes the notification types that are supported by Amazon EC2 Auto Scaling.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeAutoScalingNotificationTypesAnswerSchema) },
          },
        },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeAutoScalingNotificationTypes'),
        Version: z.literal('2011-01-01'),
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

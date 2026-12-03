import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DescribeInstanceEventNotificationAttributesResultSchema } from '../components'

export const actionDescribeInstanceEventNotificationAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeInstanceEventNotificationAttributes',
    describeRoute({
      operationId: 'GET_DescribeInstanceEventNotificationAttributes',
      description:
        'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DescribeInstanceEventNotificationAttributesResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DescribeInstanceEventNotificationAttributes'),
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
    '/#Action=DescribeInstanceEventNotificationAttributes',
    describeRoute({
      operationId: 'POST_DescribeInstanceEventNotificationAttributes',
      description:
        'Describes the tag keys that are registered to appear in scheduled event notifications for resources in the current Region.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(DescribeInstanceEventNotificationAttributesResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeInstanceEventNotificationAttributes'),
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

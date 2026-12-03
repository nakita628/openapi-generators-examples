import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceContentionFaultSchema } from '../components'

export const actionDeleteNotificationConfigurationHandler = new Hono()
  .get(
    '/#Action=DeleteNotificationConfiguration',
    describeRoute({
      operationId: 'GET_DeleteNotificationConfiguration',
      description: 'Deletes the specified notification.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TopicARN: z.string().min(1).max(255),
        Action: z.literal('DeleteNotificationConfiguration'),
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
    '/#Action=DeleteNotificationConfiguration',
    describeRoute({
      operationId: 'POST_DeleteNotificationConfiguration',
      description: 'Deletes the specified notification.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DeleteNotificationConfiguration'),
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

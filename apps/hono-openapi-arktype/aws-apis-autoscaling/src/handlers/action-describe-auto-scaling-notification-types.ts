import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({ Action: "'DescribeAutoScalingNotificationTypes'", Version: "'2011-01-01'" }),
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
      type({ Action: "'DescribeAutoScalingNotificationTypes'", Version: "'2011-01-01'" }),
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

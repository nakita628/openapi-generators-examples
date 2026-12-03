import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DescribeSubscribersForNotificationRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayDescribeSubscribersForNotificationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification',
    sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSBudgetServiceGateway.DescribeSubscribersForNotification'",
      }),
    ),
    sValidator('json', DescribeSubscribersForNotificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

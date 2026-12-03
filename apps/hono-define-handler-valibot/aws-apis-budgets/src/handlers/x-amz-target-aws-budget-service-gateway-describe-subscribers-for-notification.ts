import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeSubscribersForNotificationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeSubscribersForNotification',
    postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

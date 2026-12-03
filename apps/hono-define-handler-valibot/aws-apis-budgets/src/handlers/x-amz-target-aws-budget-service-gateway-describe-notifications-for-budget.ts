import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeNotificationsForBudgetHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeNotificationsForBudget',
    postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

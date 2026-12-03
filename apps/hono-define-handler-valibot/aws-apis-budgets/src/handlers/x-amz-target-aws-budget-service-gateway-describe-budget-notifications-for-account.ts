import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetNotificationsForAccount',
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionsForAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForAccount',
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

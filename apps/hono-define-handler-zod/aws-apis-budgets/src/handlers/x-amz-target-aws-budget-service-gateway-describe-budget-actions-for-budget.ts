import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetActionsForBudget',
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )

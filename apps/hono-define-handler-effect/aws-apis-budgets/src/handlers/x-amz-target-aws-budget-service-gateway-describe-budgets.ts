import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgets',
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)

import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDescribeBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DescribeBudgetAction',
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

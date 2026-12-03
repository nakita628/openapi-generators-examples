import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayExecuteBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
  postXAmzTargetAWSBudgetServiceGatewayExecuteBudgetActionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayCreateBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
  postXAmzTargetAWSBudgetServiceGatewayCreateBudgetActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

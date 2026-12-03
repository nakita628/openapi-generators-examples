import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayUpdateBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDeleteBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
  postXAmzTargetAWSBudgetServiceGatewayDeleteBudgetActionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

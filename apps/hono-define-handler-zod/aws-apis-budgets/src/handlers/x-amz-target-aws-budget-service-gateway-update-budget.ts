import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayUpdateBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
  postXAmzTargetAWSBudgetServiceGatewayUpdateBudgetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

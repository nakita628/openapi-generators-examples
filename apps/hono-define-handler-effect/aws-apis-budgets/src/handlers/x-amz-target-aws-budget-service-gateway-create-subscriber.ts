import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayCreateSubscriberHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayCreateSubscriberHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateSubscriber',
  postXAmzTargetAWSBudgetServiceGatewayCreateSubscriberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

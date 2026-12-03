import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayUpdateSubscriberHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateSubscriber',
  postXAmzTargetAWSBudgetServiceGatewayUpdateSubscriberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

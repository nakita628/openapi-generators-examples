import { Hono } from 'hono'
import { postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberHandler } from '../routes'

export const xAmzTargetAwsBudgetServiceGatewayDeleteSubscriberHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
  postXAmzTargetAWSBudgetServiceGatewayDeleteSubscriberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

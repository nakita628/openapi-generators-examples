import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteSubscriberRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayDeleteSubscriberHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteSubscriber',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSBudgetServiceGateway.DeleteSubscriber'",
    }),
  ),
  sValidator('json', DeleteSubscriberRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

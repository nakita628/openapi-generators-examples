import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExecuteBudgetActionRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayExecuteBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.ExecuteBudgetAction',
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
      'x-amz-target': "'AWSBudgetServiceGateway.ExecuteBudgetAction'",
    }),
  ),
  sValidator('json', ExecuteBudgetActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

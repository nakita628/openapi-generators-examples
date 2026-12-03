import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteBudgetActionRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayDeleteBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.DeleteBudgetAction',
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
      'x-amz-target': "'AWSBudgetServiceGateway.DeleteBudgetAction'",
    }),
  ),
  sValidator('json', DeleteBudgetActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

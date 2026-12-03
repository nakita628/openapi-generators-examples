import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateBudgetActionRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayCreateBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudgetAction',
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
      'x-amz-target': "'AWSBudgetServiceGateway.CreateBudgetAction'",
    }),
  ),
  sValidator('json', CreateBudgetActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

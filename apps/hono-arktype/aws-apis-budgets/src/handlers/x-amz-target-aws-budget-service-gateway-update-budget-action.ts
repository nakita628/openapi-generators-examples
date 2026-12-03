import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateBudgetActionRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayUpdateBudgetActionHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudgetAction',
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
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateBudgetAction'",
    }),
  ),
  sValidator('json', UpdateBudgetActionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

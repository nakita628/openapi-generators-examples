import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UpdateBudgetRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayUpdateBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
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
      'x-amz-target': "'AWSBudgetServiceGateway.UpdateBudget'",
    }),
  ),
  sValidator('json', UpdateBudgetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

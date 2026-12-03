import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateBudgetRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayCreateBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.CreateBudget',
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
      'x-amz-target': "'AWSBudgetServiceGateway.CreateBudget'",
    }),
  ),
  sValidator('json', CreateBudgetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

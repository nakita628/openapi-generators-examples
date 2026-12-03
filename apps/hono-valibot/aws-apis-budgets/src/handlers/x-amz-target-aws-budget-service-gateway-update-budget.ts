import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateBudgetRequestSchema } from '../components'

export const xAmzTargetAwsBudgetServiceGatewayUpdateBudgetHandler = new Hono().post(
  '/#X-Amz-Target=AWSBudgetServiceGateway.UpdateBudget',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSBudgetServiceGateway.UpdateBudget'),
    }),
  ),
  sValidator('json', UpdateBudgetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

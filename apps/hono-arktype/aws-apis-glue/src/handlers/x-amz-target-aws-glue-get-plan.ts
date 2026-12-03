import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetPlanRequestSchema } from '../components'

export const xAmzTargetAwsGlueGetPlanHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetPlan',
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
      'x-amz-target': "'AWSGlue.GetPlan'",
    }),
  ),
  sValidator('json', GetPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

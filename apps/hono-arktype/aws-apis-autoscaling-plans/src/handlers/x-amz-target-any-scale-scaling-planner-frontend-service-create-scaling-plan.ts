import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateScalingPlanRequestSchema } from '../components'

export const xAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlanHandler =
  new Hono().post(
    '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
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
        'x-amz-target': "'AnyScaleScalingPlannerFrontendService.CreateScalingPlan'",
      }),
    ),
    sValidator('json', CreateScalingPlanRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

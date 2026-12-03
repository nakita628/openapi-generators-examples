import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetAutoScalingGroupRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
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
        'x-amz-target': "'ComputeOptimizerService.GetAutoScalingGroupRecommendations'",
      }),
    ),
    sValidator('json', GetAutoScalingGroupRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

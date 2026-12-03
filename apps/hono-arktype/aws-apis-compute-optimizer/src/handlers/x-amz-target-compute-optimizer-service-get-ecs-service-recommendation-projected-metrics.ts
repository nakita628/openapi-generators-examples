import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetECSServiceRecommendationProjectedMetricsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEcsServiceRecommendationProjectedMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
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
        'x-amz-target': "'ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics'",
      }),
    ),
    sValidator('json', GetECSServiceRecommendationProjectedMetricsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

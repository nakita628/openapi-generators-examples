import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetEC2RecommendationProjectedMetricsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEc2RecommendationProjectedMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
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
        'x-amz-target': "'ComputeOptimizerService.GetEC2RecommendationProjectedMetrics'",
      }),
    ),
    sValidator('json', GetEC2RecommendationProjectedMetricsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

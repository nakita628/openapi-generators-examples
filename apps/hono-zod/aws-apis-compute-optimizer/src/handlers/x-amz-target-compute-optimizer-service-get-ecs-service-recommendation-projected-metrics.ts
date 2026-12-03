import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetECSServiceRecommendationProjectedMetricsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEcsServiceRecommendationProjectedMetricsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal(
          'ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
        ),
      }),
    ),
    sValidator('json', GetECSServiceRecommendationProjectedMetricsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteRecommendationPreferencesRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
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
        'x-amz-target': "'ComputeOptimizerService.DeleteRecommendationPreferences'",
      }),
    ),
    sValidator('json', DeleteRecommendationPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

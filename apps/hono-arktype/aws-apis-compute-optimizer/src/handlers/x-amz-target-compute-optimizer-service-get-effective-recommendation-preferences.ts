import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetEffectiveRecommendationPreferencesRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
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
        'x-amz-target': "'ComputeOptimizerService.GetEffectiveRecommendationPreferences'",
      }),
    ),
    sValidator('json', GetEffectiveRecommendationPreferencesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

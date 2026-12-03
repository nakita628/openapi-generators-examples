import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutRecommendationPreferencesRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServicePutRecommendationPreferencesHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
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
      'x-amz-target': "'ComputeOptimizerService.PutRecommendationPreferences'",
    }),
  ),
  sValidator('json', PutRecommendationPreferencesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

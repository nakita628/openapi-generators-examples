import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetRecommendationPreferencesRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetRecommendationPreferencesHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
  sValidator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
      'x-amz-target': "'ComputeOptimizerService.GetRecommendationPreferences'",
    }),
  ),
  sValidator('json', GetRecommendationPreferencesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

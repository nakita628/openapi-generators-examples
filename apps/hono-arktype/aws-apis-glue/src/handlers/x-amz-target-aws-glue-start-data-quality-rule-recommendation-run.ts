import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StartDataQualityRuleRecommendationRunRequestSchema } from '../components'

export const xAmzTargetAwsGlueStartDataQualityRuleRecommendationRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartDataQualityRuleRecommendationRun',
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
      'x-amz-target': "'AWSGlue.StartDataQualityRuleRecommendationRun'",
    }),
  ),
  sValidator('json', StartDataQualityRuleRecommendationRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

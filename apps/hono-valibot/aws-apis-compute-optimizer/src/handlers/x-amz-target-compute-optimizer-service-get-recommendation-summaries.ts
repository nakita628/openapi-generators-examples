import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetRecommendationSummariesRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetRecommendationSummariesHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
  sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ComputeOptimizerService.GetRecommendationSummaries'),
    }),
  ),
  sValidator('json', GetRecommendationSummariesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

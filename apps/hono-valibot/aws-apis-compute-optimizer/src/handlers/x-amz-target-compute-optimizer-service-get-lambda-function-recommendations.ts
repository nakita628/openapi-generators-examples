import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetLambdaFunctionRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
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
        'x-amz-target': v.literal('ComputeOptimizerService.GetLambdaFunctionRecommendations'),
      }),
    ),
    sValidator('json', GetLambdaFunctionRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

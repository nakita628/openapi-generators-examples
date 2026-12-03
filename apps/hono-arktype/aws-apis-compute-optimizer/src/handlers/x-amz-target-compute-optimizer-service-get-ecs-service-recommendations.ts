import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetECSServiceRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEcsServiceRecommendationsHandler = new Hono().post(
  '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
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
      'x-amz-target': "'ComputeOptimizerService.GetECSServiceRecommendations'",
    }),
  ),
  sValidator('json', GetECSServiceRecommendationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)

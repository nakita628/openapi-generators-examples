import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetEC2InstanceRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceGetEc2InstanceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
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
        'x-amz-target': "'ComputeOptimizerService.GetEC2InstanceRecommendations'",
      }),
    ),
    sValidator('json', GetEC2InstanceRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

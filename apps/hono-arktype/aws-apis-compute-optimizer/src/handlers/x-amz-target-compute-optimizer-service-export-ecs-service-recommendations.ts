import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportECSServiceRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceExportEcsServiceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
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
        'x-amz-target': "'ComputeOptimizerService.ExportECSServiceRecommendations'",
      }),
    ),
    sValidator('json', ExportECSServiceRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

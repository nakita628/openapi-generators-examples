import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportEC2InstanceRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceExportEc2InstanceRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations',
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
        'x-amz-target': "'ComputeOptimizerService.ExportEC2InstanceRecommendations'",
      }),
    ),
    sValidator('json', ExportEC2InstanceRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

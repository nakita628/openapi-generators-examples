import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ExportEBSVolumeRecommendationsRequestSchema } from '../components'

export const xAmzTargetComputeOptimizerServiceExportEbsVolumeRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations',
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
        'x-amz-target': "'ComputeOptimizerService.ExportEBSVolumeRecommendations'",
      }),
    ),
    sValidator('json', ExportEBSVolumeRecommendationsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )

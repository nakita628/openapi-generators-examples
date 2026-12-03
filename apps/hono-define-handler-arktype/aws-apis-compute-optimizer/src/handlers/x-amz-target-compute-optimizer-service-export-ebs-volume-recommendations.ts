import { Hono } from 'hono'
import { postXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsHandler } from '../routes'

export const xAmzTargetComputeOptimizerServiceExportEbsVolumeRecommendationsHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations',
    postXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

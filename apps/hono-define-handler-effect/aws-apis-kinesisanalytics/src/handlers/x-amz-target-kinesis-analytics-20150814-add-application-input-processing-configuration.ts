import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationInputProcessingConfiguration',
    postXAmzTargetKinesisAnalytics20150814AddApplicationInputProcessingConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

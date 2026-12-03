import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInputProcessingConfiguration',
    postXAmzTargetKinesisAnalytics20180523AddApplicationInputProcessingConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

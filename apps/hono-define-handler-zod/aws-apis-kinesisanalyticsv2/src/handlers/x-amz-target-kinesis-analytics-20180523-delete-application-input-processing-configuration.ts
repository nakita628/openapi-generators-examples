import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationInputProcessingConfiguration',
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationInputProcessingConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

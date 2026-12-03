import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationInputProcessingConfiguration',
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

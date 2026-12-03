import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplicationCloudWatchLoggingOption',
    postXAmzTargetKinesisAnalytics20150814DeleteApplicationCloudWatchLoggingOptionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

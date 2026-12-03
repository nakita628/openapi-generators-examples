import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationCloudWatchLoggingOption',
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationCloudWatchLoggingOptionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

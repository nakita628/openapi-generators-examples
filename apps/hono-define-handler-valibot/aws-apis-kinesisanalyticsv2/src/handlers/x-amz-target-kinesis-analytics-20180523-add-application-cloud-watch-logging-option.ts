import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
    postXAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

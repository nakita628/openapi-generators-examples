import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationCloudWatchLoggingOption',
    postXAmzTargetKinesisAnalytics20150814AddApplicationCloudWatchLoggingOptionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplicationPresignedUrl',
    postXAmzTargetKinesisAnalytics20180523CreateApplicationPresignedUrlHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

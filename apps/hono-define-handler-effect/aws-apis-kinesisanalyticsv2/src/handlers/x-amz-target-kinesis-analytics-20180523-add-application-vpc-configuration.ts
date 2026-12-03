import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration',
    postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

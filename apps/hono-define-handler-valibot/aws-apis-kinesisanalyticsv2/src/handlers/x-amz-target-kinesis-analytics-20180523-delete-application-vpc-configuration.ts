import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationVpcConfiguration',
    postXAmzTargetKinesisAnalytics20180523DeleteApplicationVpcConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )

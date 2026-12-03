import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523AddApplicationOutputHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523AddApplicationOutputHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationOutput',
  postXAmzTargetKinesisAnalytics20180523AddApplicationOutputHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

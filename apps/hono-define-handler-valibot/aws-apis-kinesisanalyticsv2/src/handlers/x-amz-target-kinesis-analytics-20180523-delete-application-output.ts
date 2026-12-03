import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DeleteApplicationOutputHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationOutputHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplicationOutput',
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationOutputHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

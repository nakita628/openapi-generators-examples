import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523AddApplicationInputHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523AddApplicationInputHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationInput',
  postXAmzTargetKinesisAnalytics20180523AddApplicationInputHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

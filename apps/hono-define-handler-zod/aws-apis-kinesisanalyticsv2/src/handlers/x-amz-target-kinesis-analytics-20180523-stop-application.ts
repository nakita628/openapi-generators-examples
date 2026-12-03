import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523StopApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523StopApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.StopApplication',
  postXAmzTargetKinesisAnalytics20180523StopApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

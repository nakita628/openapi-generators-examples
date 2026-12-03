import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523DeleteApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523DeleteApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.DeleteApplication',
  postXAmzTargetKinesisAnalytics20180523DeleteApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

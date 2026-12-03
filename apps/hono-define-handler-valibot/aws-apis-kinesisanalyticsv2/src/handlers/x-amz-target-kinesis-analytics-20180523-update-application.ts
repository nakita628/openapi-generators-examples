import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523UpdateApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523UpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.UpdateApplication',
  postXAmzTargetKinesisAnalytics20180523UpdateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

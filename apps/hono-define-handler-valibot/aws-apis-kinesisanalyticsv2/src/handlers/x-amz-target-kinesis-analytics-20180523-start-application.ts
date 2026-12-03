import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523StartApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523StartApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.StartApplication',
  postXAmzTargetKinesisAnalytics20180523StartApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

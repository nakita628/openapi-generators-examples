import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523CreateApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523CreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.CreateApplication',
  postXAmzTargetKinesisAnalytics20180523CreateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

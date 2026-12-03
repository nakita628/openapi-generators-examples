import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814StartApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814StartApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.StartApplication',
  postXAmzTargetKinesisAnalytics20150814StartApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

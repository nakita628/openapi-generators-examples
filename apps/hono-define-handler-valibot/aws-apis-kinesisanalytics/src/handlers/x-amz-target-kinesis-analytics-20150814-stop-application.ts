import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814StopApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814StopApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.StopApplication',
  postXAmzTargetKinesisAnalytics20150814StopApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

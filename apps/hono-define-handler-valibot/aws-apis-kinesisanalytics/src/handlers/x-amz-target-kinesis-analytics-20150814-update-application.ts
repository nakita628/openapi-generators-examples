import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814UpdateApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814UpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.UpdateApplication',
  postXAmzTargetKinesisAnalytics20150814UpdateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

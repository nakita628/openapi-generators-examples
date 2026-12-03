import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814CreateApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814CreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.CreateApplication',
  postXAmzTargetKinesisAnalytics20150814CreateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

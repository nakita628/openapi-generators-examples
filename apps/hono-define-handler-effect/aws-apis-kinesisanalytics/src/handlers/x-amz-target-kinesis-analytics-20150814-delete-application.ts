import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814DeleteApplicationHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814DeleteApplicationHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.DeleteApplication',
  postXAmzTargetKinesisAnalytics20150814DeleteApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

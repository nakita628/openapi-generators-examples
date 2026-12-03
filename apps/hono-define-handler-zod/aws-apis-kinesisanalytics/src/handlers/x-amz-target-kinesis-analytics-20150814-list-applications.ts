import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814ListApplicationsHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814ListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.ListApplications',
  postXAmzTargetKinesisAnalytics20150814ListApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

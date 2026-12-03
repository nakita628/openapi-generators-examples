import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523ListApplicationsHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523ListApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplications',
  postXAmzTargetKinesisAnalytics20180523ListApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)

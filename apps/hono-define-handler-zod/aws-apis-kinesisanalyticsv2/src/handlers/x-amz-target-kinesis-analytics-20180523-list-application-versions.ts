import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20180523ListApplicationVersionsHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20180523ListApplicationVersionsHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20180523.ListApplicationVersions',
  postXAmzTargetKinesisAnalytics20180523ListApplicationVersionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)

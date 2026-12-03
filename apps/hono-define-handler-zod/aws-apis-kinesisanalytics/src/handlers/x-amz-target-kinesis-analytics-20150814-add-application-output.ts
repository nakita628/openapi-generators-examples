import { Hono } from 'hono'
import { postXAmzTargetKinesisAnalytics20150814AddApplicationOutputHandler } from '../routes'

export const xAmzTargetKinesisAnalytics20150814AddApplicationOutputHandler = new Hono().post(
  '/#X-Amz-Target=KinesisAnalytics_20150814.AddApplicationOutput',
  postXAmzTargetKinesisAnalytics20150814AddApplicationOutputHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
